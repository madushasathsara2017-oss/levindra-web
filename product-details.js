window.onload = function() {
    // 1. URL එකෙන් භාණ්ඩයේ ID එක ලබා ගැනීම
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    
    // 2. භාණ්ඩ ලැයිස්තුවෙන් (Array) අදාළ භාණ්ඩය සෙවීම
    // සටහන: 'products' කියන Array එක ඔබේ books.js හෝ script.js හි තිබිය යුතුය
    const product = products.find(p => p.id === id);

    if (product) {
        // --- මූලික විස්තර පිරවීම ---
        const pImage = document.getElementById('p-image');
        const pName = document.getElementById('p-name');
        const pBrand = document.getElementById('p-brand');
        const pDesc = document.getElementById('p-desc');
        const pStatus = document.getElementById('p-status');

        if(pImage) pImage.src = product.image;
        if(pName) pName.innerText = product.name;
        if(pBrand) pBrand.innerText = product.brand || "Levindra"; 
        if(pDesc) pDesc.innerText = product.description;
        if(pStatus) pStatus.innerText = product.status || "In Stock";

        // --- මිල ගණන් සහ වට්ටම් පාලනය ---
        const oldPriceElem = document.getElementById('p-old-price');
        const newPriceElem = document.getElementById('p-new-price');
        const discountTag = document.getElementById('p-discount-tag');

        if (product.discountPrice < product.price) {
            // වට්ටමක් ඇත්නම්
            if(oldPriceElem) {
                oldPriceElem.innerText = "Rs. " + product.price.toFixed(2);
                oldPriceElem.style.display = "inline"; // පෙන්වන්න
            }
            if(newPriceElem) newPriceElem.innerText = "Rs. " + product.discountPrice.toFixed(2);
            if(discountTag) {
                discountTag.style.display = "block";
                discountTag.innerText = product.discountPercentage + "% OFF";
            }
        } else {
            // වට්ටමක් නැත්නම්
            if(oldPriceElem) oldPriceElem.style.display = "none"; // පරණ මිල සඟවන්න
            if(newPriceElem) newPriceElem.innerText = "Rs. " + product.price.toFixed(2);
            if(discountTag) discountTag.style.display = "none";
        }

        // --- විශේෂාංග (Pages) පාලනය ---
        // පොත් වලට පමණක් අදාළ පේජ් ගණන (බෝතල් වලදී මෙය සඟවයි)
        const pagesElem = document.getElementById('p-pages');
        if (pagesElem) {
            if (product.pages) {
                pagesElem.parentElement.style.display = "block";
                pagesElem.innerText = product.pages;
            } else {
                pagesElem.parentElement.style.display = "none"; // බෝතල් සඳහා මෙය සැඟවේ
            }
        }

    } else {
        // භාණ්ඩය හමු නොවූයේ නම්
        console.error("Product not found! ID: " + id);
        // අවශ්‍ය නම් පාරිභෝගිකයා නැවත Home Page එකට යැවිය හැක
        // window.location.href = 'index.html';
    }
}

// භාණ්ඩය කරත්තයට එකතු කිරීමේ function එක (පසුව සකස් කිරීමට)
function addToCart() {
    alert("Product added to cart!");
}