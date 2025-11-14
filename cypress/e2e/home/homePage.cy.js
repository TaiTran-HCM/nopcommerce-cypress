import { HomePage } from '../../pages/HomePage';
import { HeaderComponent, headerLinks } from '../../components/HeaderComponent';
import { FooterComponent } from '../../components/FooterComponent';
import { ProductCardComponent } from '../../components/ProductCardComponent';
import featureProduct from '../../fixtures/data/feature_product.json';
import searchProduct from '../../fixtures/data/search_product.json';
import { TopCartComponent } from '../../components/TopCartComponent';
import { WishlistComponent } from '../../components/WishlistComponent';
import { assertUrlIncludes } from '../../utils/assert';
import { SearchComponent } from '../../components/SearchComponent';
import { SigninPage } from '../../pages/SigninPage';
import users from '../../fixtures/data/users.json';

const home = new HomePage();
const header = new HeaderComponent(home);
const footer = new FooterComponent();
const productCards = new ProductCardComponent();
const topCart = new TopCartComponent();
const wishlist = new WishlistComponent();
const search = new SearchComponent();
const signin = new SigninPage();

describe('Homepage', () => {
    const firstProduct = featureProduct.products[0];

    context('Guest user', () => {
        beforeEach(() => {
            home.visit();
        });

        describe('Page load', () => {
            it('should load homepage successfully', () => {
                home.verifyTitle();
                home.verifyUrl();
            });
        });

        describe('Header & Footer', () => {
            it('should display all header components', () => {
                header.verifyHeader();
            });

            it('should display footer links correctly', () => {
                footer.verifyFooterLinks();
            });
        });

        describe('Featured products', () => {
            it('should display all featured products', () => {
                featureProduct.products.forEach(product => {
                    productCards.verifyProduct(product.id, product.name, product.rate, product.price);
                });
            });

            it('should navigate to product detail when click image', () => {
                productCards.clickImage(firstProduct.id);
                assertUrlIncludes(firstProduct.link);
            });

            it('should navigate to product detail when click title', () => {
                productCards.clickTitle(firstProduct.id);
                assertUrlIncludes(firstProduct.link);
            });
        });

        describe('Cart & Wishlist', () => {
            it('should add product to cart', () => {
                topCart.addProductAndVerify(productCards, firstProduct.id);
            });

            it('should add product to wishlist', () => {
                wishlist.addProductAndVerify(productCards, firstProduct.id);
            });
        });

        describe('Search', () => {
            it('should find existing product', () => {
                search.search(searchProduct.keyword);
                search.verifyProductInResults(productCards, searchProduct.products);
            });
        });
    });

    context('Logged-in user', () => {
        beforeEach(() => {
            home.visit();
            header.clickHeaderLink(headerLinks.login.label);
            signin.fillCredentials(users.validUser);
            signin.submit();
        });

        it('header should display logout and my account', () => {
            header.verifyHeaderLinks(true);
        });

        it('should load homepage successfully', () => {
            home.verifyTitle();
            home.verifyUrl();
        });
    });
});



