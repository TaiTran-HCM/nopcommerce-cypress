import { assertUrlIncludes } from '../utils/assert';
import { HomePage } from '../pages/HomePage';
import { FOOTER_LOCATORS as LOC } from '../locators/footerLocators';

const homePage = new HomePage();

export const footerLinks = {
    information: {
        sitemap: { label: 'Sitemap', url: '/sitemap', requireLogin: false },
        shippingReturns: { label: 'Shipping & returns', url: '/shipping-returns', requireLogin: false },
        conditionsOfUse: { label: 'Conditions of Use', url: '/conditions-of-use', requireLogin: false },
        aboutUs: { label: 'About us', url: '/about-us', requireLogin: false },
        contactUs: { label: 'Contact us', url: '/contactus', requireLogin: false },
    },
    customerService: {
        search: { label: 'Search', url: '/search', requireLogin: false },
        news: { label: 'News', url: '/news', requireLogin: false },
        blog: { label: 'Blog', url: '/blog', requireLogin: false },
        recentlyViewed: { label: 'Recently viewed products', url: '/recentlyviewedproducts', requireLogin: false },
        compareProducts: { label: 'Compare products list', url: '/compareproducts', requireLogin: false },
        newProducts: { label: 'New products', url: '/newproducts', requireLogin: false },
    },
    myAccount: {
        myAccount: { label: 'My account', url: '/customer/info', requireLogin: true },
        orders: { label: 'Orders', url: '/order/history', requireLogin: true },
        addresses: { label: 'Addresses', url: '/customer/addresses', requireLogin: true },
        shoppingCart: { label: 'Shopping cart', url: '/cart', requireLogin: false },
        wishlist: { label: 'Wishlist', url: '/wishlist', requireLogin: false },
        vendorApply: { label: 'Apply for vendor account', url: '/vendor/apply', requireLogin: true },
    },
};

export const footerTopics = {
    information: { label: 'Information' },
    customerService: { label: 'Customer service' },
    myAccount: { label: 'My account' },
};

export class FooterComponent {
    getFooterLink(topicLabel, linkLabel) {
        return cy.get(LOC.menu)
            .contains(topicLabel)
            .parent()
            .find(LOC.link)
            .contains(linkLabel)
            .should('be.visible')
            .scrollIntoView();
    }

    clickFooterLink(topicLabel, linkLabel) {
        return this.getFooterLink(topicLabel, linkLabel).click();
    }

    clickFooterLinkAndAssert(topicLabel, linkLabel, expectedUrl) {
        this.clickFooterLink(topicLabel, linkLabel);
        assertUrlIncludes(expectedUrl);
    }

    verifyFooterLinks(isLogin = false) {
        Object.keys(footerTopics).forEach(topicKey => {
            const topicObject = footerTopics[topicKey];
            const links = footerLinks[topicKey];

            Object.keys(links).forEach(linkKey => {
                const linkObject = links[linkKey];
                const isRequireLogin = linkObject.requireLogin;

                if (isRequireLogin && !isLogin) {
                    this.clickFooterLinkAndAssert(topicObject.label, linkObject.label, '/login');
                } else {
                    this.clickFooterLinkAndAssert(topicObject.label, linkObject.label, linkObject.url);
                }

                cy.go('back');
                homePage.isHomePage();
            });
        });
    }
}