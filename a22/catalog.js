const catalog = {
  store: "TechShop",
  settings: {
    currency: "EUR",
    showStock: true,
  },
  featured: {
    name: "Monitor",
    price: 199.99,
  },
};

function showCatalog(title, catalogToShow) {
  console.log(title, JSON.stringify(catalogToShow, null, 2))
}

function updateFeatured(catalogToUpdate, newName, newPrice) {
  const trimmedName = typeof newName === "string" ? newName.trim() : ""
  if (trimmedName === "" || typeof newPrice !== "number" || !Number.isFinite(newPrice) || newPrice <= 0) {
    console.log("updateFeatured: nombre o precio no válidos, no se modifica nada.")
    return false
  }
  catalogToUpdate.featured.name = trimmedName
  catalogToUpdate.featured.price = newPrice
  return true
}

const shallowCopy = { ...catalog }
const deepCopy = structuredClone(catalog)

shallowCopy.store = "TechShop Outlet"
shallowCopy.settings.showStock = false

deepCopy.store = "TechShop Online"
deepCopy.settings.currency = "USD"

showCatalog("Original:", catalog)
showCatalog("Copia superficial:", shallowCopy)
showCatalog("Copia profunda:", deepCopy)

updateFeatured(deepCopy, "Portátil", 899)
updateFeatured(deepCopy, "", -5)

showCatalog("Copia profunda tras updateFeatured:", deepCopy)
showCatalog("Original (featured sin cambios):", catalog)
