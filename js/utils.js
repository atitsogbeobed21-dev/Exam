

function totalPrice(items) {
  return items.reduce((total, item) => {
    return total + (item.price * item.qty);
  }, 0);
}

function inStock(items) {
  return items.filter(item => item.inStock === true);
}
function findById(items, id) {
  return items.find(item => item.id === id);
}

function names(items) {
  return items.map(item => item.name);
}

function sortByPrice(items) {
  return [...items].sort((a, b) => a.price - b.price);
}

export { totalPrice, inStock, findById, names, sortByPrice };
