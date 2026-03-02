let shoppingcart = {
  items: [],
  add(items) {
    this.items.push(items);
  },
  remove(item) {
    (this, (items = this.items.filter((i) => i !== item)));
  },
};
