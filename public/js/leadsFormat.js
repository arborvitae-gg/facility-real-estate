function formatPrice(lead) {
    if (lead.term === 'lease') {
        if (lead.min_monthly_rent === lead.max_monthly_rent) {
            return `$${formatNumber(lead.min_monthly_rent)}/mo`;
        } else {
            return `$${formatNumber(lead.min_monthly_rent)}-$${formatNumber(lead.max_monthly_rent)}/mo`;
        }
    } else {
        if (lead.min_price === lead.max_price) {
            const price = parseInt(lead.min_price);
            if (price >= 1000000) {
                return `$${(price / 1000000).toFixed(1)}M`;
            } else {
                return `$${formatNumber(price)}`;
            }
        } else {
            const minPrice = parseInt(lead.min_price);
            const maxPrice = parseInt(lead.max_price);
            
            const minFormatted = minPrice >= 1000000 ? 
                `$${(minPrice / 1000000).toFixed(1)}M` : `$${formatNumber(minPrice)}`;
            
            const maxFormatted = maxPrice >= 1000000 ? 
                `$${(maxPrice / 1000000).toFixed(1)}M` : `$${formatNumber(maxPrice)}`;
            
            return `${minFormatted}-${maxFormatted}`;
        }
    }
}

function formatNumber(num) {
    return parseInt(num || 0).toLocaleString('en-US');
}

function formatCeiling(ceiling) {
    return ceiling && ceiling !== "—" ? ceiling : "—";
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return `${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}/${date.getFullYear()}`;
}

function formatSF(lead) {
    if (lead.min_sf === lead.max_sf) {
        return formatNumber(lead.min_sf);
    } else {
        return `${formatNumber(lead.min_sf)}-${formatNumber(lead.max_sf)}`;
    }
}