export const PRODUCT_CARD_LOCATORS = {
    card: (productId) => `div.item-box > article.product-item[data-productid="${productId}"]`,
    addToCartBtn: 'div.buttons > button.product-box-add-to-cart-button',
    addToWishlistBtn: 'div.buttons > button.add-to-wishlist-button',
    productTitle: 'h2.product-title',
    productPrice: '.prices > .price.actual-price',
    productRate: '.product-rating-box > .rating > div',
    productImage: 'div.picture a img',
};
