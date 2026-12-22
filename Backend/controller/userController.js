const list = [
    {
        id: 1,
        title: 'Your First Product 1',
        description: 'Description for Product 1',
        price: 10.99,
        category: 'beauty',
        image: 'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp'
    },
    {
        id: 2,
        title: 'Your Second Product 2',
        description: 'Description for Product 2',
        price: 10.99,
        category: 'beauty',
        image: 'https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp'
    },
    {
        id: 3,
        title: 'Your Third Product 3',
        description: 'Description for Product 3',
        price: 10.99,
        category: 'beauty',
        image: 'https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp'
    },
    {
        id: 4,
        title: 'Your Fourth Product 4',
        description: 'Description for Product 4',
        price: 10.99,
        category: 'beauty',
        image: 'https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp'
    },
    {
        id: 5,
        title: 'Your Fifth Product 5',
        description: 'Description for Product 5',
        price: 10.99,
        category: 'beauty',
        image: 'https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp'
    }
]
const products = (req, res) => {
    console.log('api called!');
    res.status(200).json(list);
};

module.exports = { products };
