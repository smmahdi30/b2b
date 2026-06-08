// options-data.js - Single source of truth for product option values
var productOptions = {
    variationTypes: [
        { id: 1, name: 'Size' },
        { id: 2, name: 'Weight' },
        { id: 3, name: 'Packaging' }
    ],
    categories: [
        { id: 1, name: 'Grains & Pulses' },
        { id: 2, name: 'Oil & Fats' },
        { id: 3, name: 'Spices' },
        { id: 4, name: 'Essentials' },
        { id: 5, name: 'Beverages' }
    ],
    subCategories: [
        { id: 1, name: 'Rice', categoryName: 'Grains & Pulses' },
        { id: 2, name: 'Lentils', categoryName: 'Grains & Pulses' },
        { id: 3, name: 'Wheat', categoryName: 'Grains & Pulses' }
    ],
    brands: [
        { id: 1, name: 'Fresh' },
        { id: 2, name: 'Bashundhara' },
        { id: 3, name: 'ACI' },
        { id: 4, name: 'Radhuni' },
        { id: 5, name: 'Molla' }
    ],
    units: [
        { id: 1, name: 'KG' },
        { id: 2, name: 'Liter' },
        { id: 3, name: 'Pack' },
        { id: 4, name: 'Box' },
        { id: 5, name: 'Carton' }
    ]
};

var nextOptionId = 100;

function getOptionNames(key) {
    return (productOptions[key] || []).map(function (o) { return o.name; });
}

function getOptionId(key, name) {
    var arr = productOptions[key] || [];
    for (var i = 0; i < arr.length; i++) {
        if (arr[i].name === name) return arr[i].id;
    }
    return null;
}

function addOption(key, name) {
    var arr = productOptions[key] || [];
    productOptions[key] = arr;
    arr.push({ id: ++nextOptionId, name: name });
    if (typeof window.updateProductForms === 'function') window.updateProductForms();
}

function removeOption(key, id) {
    var arr = productOptions[key] || [];
    productOptions[key] = arr.filter(function (o) { return o.id !== id; });
    if (typeof window.updateProductForms === 'function') window.updateProductForms();
}

function addSubCategory(name, categoryName) {
    productOptions.subCategories = productOptions.subCategories || [];
    productOptions.subCategories.push({ id: ++nextOptionId, name: name, categoryName: categoryName || '' });
    if (typeof window.updateProductForms === 'function') window.updateProductForms();
}
