import os
import re

def read_file(filepath):
    """Read file content with error handling"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.read()
    except FileNotFoundError:
        print(f"Warning: File {filepath} not found")
        return ""
    except Exception as e:
        print(f"Error reading {filepath}: {e}")
        return ""

def get_js_files_order(html_content):
    """Extract the order of JS files from the HTML"""
    js_pattern = r"<script src=['\"]([^'\"]+\.js)['\"][^>]*></script>"
    js_files = re.findall(js_pattern, html_content)
    return [js_file for js_file in js_files if not js_file.startswith('http')]

def build_html():
    # Read the original HTML template
    html_content = read_file('agent-embed.html')
    if not html_content:
        print("Error: Could not read agent-embed.html")
        return
    
    # Read and embed CSS
    css_content = read_file('public/styles/main.css')
    if css_content:
        html_content = re.sub(
            r'<style>\s*/\* {{STYLES}} \*/\s*</style>',
            f'<style>\n{css_content}\n</style>',
            html_content
        )
    
    # Remove the external CSS link
    html_content = re.sub(
        r'<link type="text/css"rel="stylesheet" href="/styles/main.css">',
        '',
        html_content
    )
    
    # Get the order of JS files from the original HTML
    js_files = get_js_files_order(html_content)
    
    # Build the combined JavaScript content
    js_content = ""
    for js_file in js_files:
        filepath = f"public/{js_file}"
        content = read_file(filepath)
        if content:
            js_content += f"// ===== {js_file} =====\n{content}\n\n"
        else:
            print(f"Warning: Could not read {filepath}")
    
    # Remove all the individual script tags (both the placeholders and the actual ones)
    # First remove the placeholder script tags
    html_content = re.sub(
        r'<!-- replace the scripts below to actual script from the scripts below, use the same order as the scripts below  -->\s*<script>\s*// {{SCRIPTS}}\s*</script>\s*<script>\s*// {{SCRIPTS}}\s*</script>\s*<script>\s*// {{SCRIPTS}}\s*</script>',
        '',
        html_content
    )
    
    # Then remove all the individual script file references
    for js_file in js_files:
        html_content = re.sub(
            f'<script src=[\'"]{re.escape(js_file)}[\'"][^>]*></script>',
            '',
            html_content
        )
    
    # Remove the "remove after replacement" comment
    html_content = re.sub(
        r'<!-- remove after replacement  -->',
        '',
        html_content
    )
    
    # Add the combined JavaScript at the location where the first script placeholder was
    # We'll place it right before the closing body tag
    if js_content:
        combined_script = f'<script>\n{js_content}\n</script>'
        html_content = html_content.replace('</body>', f'{combined_script}\n</body>')
    
    # Write the compiled HTML file
    output_file = 'agent-embed-compiled.html'
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(html_content)
    
    print(f"Successfully compiled {output_file}")
    print(f"Embedded {len(js_files)} JavaScript files and 1 CSS file")

if __name__ == "__main__":
    build_html()