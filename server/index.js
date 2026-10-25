import express from 'express'; 
import cors from 'cors';
import db from './connectdb.js';
import multer from 'multer';
import bcrypt from 'bcrypt';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
dotenv.config();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {
    return cb(null, Date.now() + '-' + file.originalname);
  }
})

const upload = multer({ storage })
app.use("/uploads", express.static("uploads"));
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
const port=process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/categories', async (req,res) => {
    const row = await db.execute('SELECT * FROM categories');
    res.json(row[0]);
})

app.get('/products', async (req,res) => {
    const row = await db.execute('SELECT * FROM products');
    res.json(row[0]);
});

app.post('/upload', upload.single('profilePicture'), async function (req, res, next) {
    console.log(req.body);
    console.log(req.file);
    const {fullName,username,email,mobile,password,address} = req.body;
    const hashedPassword =await bcrypt.hash(password,10);
    db.query(`INSERT INTO customers (full_name,username,email,address,phone_number,password,profile_picture) VALUES (?,?,?,?,?,?,?)`,
    [fullName,username,email,address,mobile,hashedPassword,req.file.filename]);
    return res.redirect('http://localhost:5173/auth/login');
})

app.post('/customer/login',upload.none(), async (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: "lax",
    });
    console.log(req.body);
    const {email,password,userType} = req.body;
    const [rows] = await db.execute('SELECT * FROM customers WHERE email = ?', [email]);
    if (rows.length === 0) {
        return res.status(401).send('Invalid email or password');
    }
    const user = rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
        return res.status(401).send('Invalid email or password');
    }
    const token =jwt.sign({ id: user.id, email: user.email,user_type: userType }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
    return res.redirect('http://localhost:5173/');
  });

app.get('/user', async (req, res) => {
    const token = req.cookies.token;
    console.log(token);
    if (!token) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);
        if(decoded.user_type==='admin'){
            const [adminRows] = await db.execute('SELECT id, email, username FROM admin WHERE id = ?', [decoded.id]);
            if (adminRows.length === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            adminRows[0].user_type = decoded.user_type;
            return res.json(adminRows[0]);
        }
        else if(decoded.user_type==='seller'){
            const [sellerRows] = await db.execute('SELECT * FROM sellers WHERE seller_id = ?', [decoded.id]);
            if (sellerRows.length === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            sellerRows[0].user_type = decoded.user_type;
            return res.json(sellerRows[0]);
        }
        const [rows] = await db.execute('SELECT id, full_name, username, email, address, phone_number, profile_picture FROM customers WHERE id = ?', [decoded.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        rows[0].user_type = decoded.user_type;
        return res.json(rows[0]);
        
    } catch (err) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
});

app.post('/admin/login',upload.none(), async (req, res) => {
    console.log(req.body);
    const {email,password,userType} = req.body;
    const [rows] = await db.execute('SELECT * FROM admin WHERE email = ?', [email]);
    if (rows.length === 0) {
        return res.status(401).send('Invalid email or password');
    }
    const user = rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
        return res.status(401).send('Invalid email or password');
    }
    const token =jwt.sign({ id: user.id, email: user.email,user_type: userType }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
    return res.redirect('http://localhost:5173/admin/dashboard');
  });

app.post('/seller/login',upload.none(), async (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: "lax",
    });
    console.log(req.body);
    const {email,password,userType} = req.body;
    const [rows] = await db.execute('SELECT * FROM sellers WHERE email = ?', [email]);
    if (rows.length === 0) {
        return res.status(401).send('Invalid email or password');
    }
    const user = rows[0];
    console.log(user);
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
        return res.status(401).send('Invalid email or password');
    }
    const token =jwt.sign({ id: user.seller_id, email: user.email,user_type: userType }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
    return res.redirect('http://localhost:5173/seller/dashboard');
  });

app.get('/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: "lax",
    });
    return res.redirect('http://localhost:5173/');
});

app.get('/products/:id', async (req,res) => {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM `products` join stores on products.store_id = stores.store_id Where products.product_id=?', [id]);
    res.json(rows[0]);
});

app.get('/products/category/:category', async (req,res) => {
    const { category } = req.params;
    const [rows] = await db.execute('SELECT * FROM products WHERE category = ?', [category]);
    res.json(rows);
});

app.get('/search/:query', async (req,res) => {
    const { query } = req.params;
    const [rows] = await db.execute('SELECT * FROM products WHERE title LIKE ?', [`%${query}%`]);
    res.json(rows);
});

app.post('/cart', async (req,res) => {
    const {username, product_id, quantity} = req.body;
    const [row] = await db.execute('SELECT * FROM cart WHERE username=? AND product_id=?', [username, product_id]);
    if (row.length > 0) {
        // If the product is already in the cart, update the quantity
        const newQuantity = row[0].quantity + quantity;
        await db.execute('UPDATE cart SET quantity=? WHERE username=? AND product_id=?', [newQuantity, username, product_id]);
    } else {
        await db.execute('INSERT INTO cart (username, product_id, quantity) VALUES (?,?,?)', [username, product_id, quantity]);
    }
    res.status(200).send('Product added to cart');
});

app.get('/:user/cart', async (req,res) => {
    const [rows] = await db.execute('SELECT * from cart INNER JOIN products ON cart.product_id=products.product_id WHERE username=?', [req.params.user]);
    res.json(rows);
});

app.post('/cart/update', async (req,res) => {
    const {username, product_id, quantity} = req.body;
    await db.execute('UPDATE cart SET quantity=? WHERE username=? AND product_id=?', [quantity, username, product_id]);
    res.status(200).send('Cart updated');
});

app.post('/cart/delete', async (req,res) => {
    const {username, product_id} = req.body;
    await db.execute('DELETE FROM cart WHERE username=? AND product_id=?', [username, product_id]);
    res.status(200).send('Cart item deleted');
});

app.post('/:user/order',async (req,res) => {
    const {user} = req.params;
    const {cartItems, address, total, paymentMethod,paymentStatus} = req.body;
    const status = 'pending';
    const {fullName, phone, street, city, state, zipCode, country} = address;
    console.log(cartItems, address, total, paymentMethod, paymentStatus);
    for (const item of cartItems) {
        const itemTotalPrice = item.totalPrice || item.total_price || (item.price * item.quantity);
        const storeId = item.store_id || item.storeId || null;
        await db.execute('INSERT INTO orders (store_id,full_name, username, product_id, quantity, order_status, phone, street_address, city, state_or_division, zip_code, country, total_price, payment_option, payment_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', [storeId, fullName, user, item.product_id, item.quantity, status, phone, street, city, state, zipCode, country, itemTotalPrice, paymentMethod, paymentStatus]);
        await db.execute('DELETE FROM cart WHERE username=? AND product_id=?', [user, item.product_id]);
    }
    res.status(200).send('Order placed successfully');
});

app.get('/:user/orders', async (req,res,next) => {
    if (req.params.user === 'admin') return next();
    const { user } = req.params;
    const [rows] = await db.execute('SELECT * FROM orders JOIN products WHERE orders.product_id=products.product_id AND orders.username = ? ORDER BY ordered_date DESC', [user]);
    res.json(rows);
});

app.get('/store/:id', async (req,res) => {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM stores WHERE store_id = ?', [id]);
    const [rows1] = await db.execute('SELECT * FROM products WHERE store_id = ?', [id]);
    rows[0].products = rows1;
    res.json(rows[0]);
})

app.post('/store/apply', upload.fields([{name:'storeProfilePhoto', maxCount:1},{name:'storeBannerPhoto', maxCount:1},{name:'nidFront', maxCount:1}, {name:'nidBack', maxCount:1}, {name:'profilePhoto', maxCount:1}, {name:'tradeLicense', maxCount:1}]), async function (req, res, next) {
    console.log('\n========== STORE APPLICATION RECEIVED ==========');
    console.log('\n📋 FORM DATA:');
    console.log(JSON.stringify(req.body, null, 2));
    const {fullName,phone,email,username,password,presentAddress,emergencyContact,storeName,businessType,businessAddress,websiteLink,storeDescription,nidNumber,tinBin,accountHolderName,bankName,branchName,accountNumber,mobileWallet,mobileWalletNumber,productType,productSource,priceRange,hasWarranty,preferredCourier,deliveryArea,returnPolicy,handlingTime,agreeToRules,confirmLegal,agreeFees,confirmAuthenticity} = req.body;
    console.log('\n📁 UPLOADED FILES:');
    if (req.files) {
        Object.keys(req.files).forEach(fieldName => {
            const file = req.files[fieldName][0];
            console.log(`\n${fieldName}:`);
            console.log(`  - Filename: ${file.originalname}`);
            console.log(`  - Path: ${file.path}`);
            console.log(`  - Size: ${file.size} bytes`);
            console.log(`  - Type: ${file.mimetype}`);
        });
    } else {
        console.log('No files uploaded');
    }
    
    // Get file paths if files were uploaded
    const storeProfilePhotoPath = req.files?.storeProfilePhoto?.[0]?.filename || null;
    const storeBannerPhotoPath = req.files?.storeBannerPhoto?.[0]?.filename || null;
    const nidFrontPath = req.files?.nidFront?.[0]?.filename || null;
    const nidBackPath = req.files?.nidBack?.[0]?.filename || null;
    const profilePhotoPath = req.files?.profilePhoto?.[0]?.filename || null;
    const tradeLicensePath = req.files?.tradeLicense?.[0]?.filename || null;
    
    console.log('\n📂 FILE PATHS:');
    console.log('  Store Profile Photo:', storeProfilePhotoPath);
    console.log('  Store Banner Photo:', storeBannerPhotoPath);
    console.log('  NID Front:', nidFrontPath);
    console.log('  NID Back:', nidBackPath);
    console.log('  Profile Photo:', profilePhotoPath);
    console.log('  Trade License:', tradeLicensePath);
    console.log('\n===============================================\n');
    const hashedPassword =await bcrypt.hash(password,10);
    // Uncomment below to save to database
    // const {storeName,ownerName,email,phoneNumber,address,description,sellerUsername} = req.body;
    await db.execute(`INSERT INTO seller_applications (
    full_name,
    phone,
    email,
    present_address,
    username,
    password,
    emergency_contact,

    store_name,
    business_type,
    business_address,
    store_description,
    store_profile_photo,
    store_banner_photo,
    website_link,
    
    nid_number,
    nid_front,
    nid_back,
    profile_photo,
    trade_license,
    tin_bin,
    
    account_holder_name,
    bank_name,
    branch_name,
    account_number,
    mobile_wallet,
    mobile_wallet_number,
    
    product_type,
    product_source,
    price_range,
    has_warranty,
    
    preferred_courier,
    delivery_area,
    return_policy,
    handling_time,
    
    agree_to_rules,
    confirm_legal,
    agree_fees,
    confirm_authenticity
) VALUES (
    ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?,
    ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?, ?
);`,
    [fullName,phone,email,presentAddress,username,hashedPassword,emergencyContact,storeName,businessType,businessAddress,storeDescription,storeProfilePhotoPath,storeBannerPhotoPath,websiteLink,nidNumber,nidFrontPath,nidBackPath,profilePhotoPath,tradeLicensePath,tinBin,accountHolderName,bankName,branchName,accountNumber,mobileWallet,mobileWalletNumber,productType,productSource,priceRange,hasWarranty,preferredCourier,deliveryArea,returnPolicy,handlingTime,agreeToRules,confirmLegal,agreeFees,confirmAuthenticity]);
    
    return res.status(200).send('Store application submitted successfully');
});

app.get('/stats', async (req,res) => {
    const [rows] = await db.execute('SELECT COUNT(*) AS total_customers FROM customers');
    const [rows4] = await db.execute('SELECT COUNT(*) AS total_sellers FROM sellers');
    const [rows1] = await db.execute('SELECT COUNT(*) AS total_products FROM products');
    const [rows2] = await db.execute('SELECT COUNT(*) AS total_orders FROM orders');
    const [rows3] = await db.execute('SELECT COUNT(*) AS total_stores FROM stores');
    console.log(rows[0]);
    res.json({totalUsers: rows[0].total_customers+rows4[0].total_sellers,totalStores: rows3[0].total_stores, totalProducts: rows1[0].total_products, totalOrders: rows2[0].total_orders});
});

app.get('/applications', async (req,res) => {
    const [rows] = await db.execute('SELECT * FROM seller_applications ORDER BY id DESC');
    res.json(rows);
});

app.get('/applications/reject/:id', async (req,res) => {
    const { id } = req.params;
    await db.execute('Update seller_applications set status="rejected" WHERE id = ?', [id]);
    res.status(200).send('Application rejected');
});

app.get('/applications/approve/:id', async (req,res) => {
    const { id } = req.params;
    await db.execute('Update seller_applications set status="approved" WHERE id = ?', [id]);
    const [rows] = await db.execute('SELECT * FROM seller_applications WHERE id = ?', [id]);
    const application = rows[0];
    console.log('Approved application:', application);
    const {full_name,email,username,password,phone,present_address} =application;
    const hashedpassword = await bcrypt.hash(password,10);
    const [result] = await db.execute('INSERT INTO sellers (full_name, email, username, password, phone, address) VALUES (?,?,?,?,?,?)', [full_name,email,username,hashedpassword,phone,present_address]);
    const sellerId = result.insertId;
    const {store_name,store_description,store_profile_photo,business_address,website_link,tin_bin,store_banner_photo,return_policy,delivery_area} =application;
    await db.execute('INSERT INTO stores (seller_id, store_name, description, logo, address, website, tax_id, banner, return_policy, shipping_policy) VALUES (?,?,?,?,?,?,?,?,?,?)', [sellerId,store_name,store_description,store_profile_photo,business_address,website_link,tin_bin,store_banner_photo,return_policy,delivery_area]);
    return res.json(application);
});

app.get('/store/total_orders/:storeId', async (req,res) => {
    const { storeId } = req.params;
    const [seller_id] = await db.execute('SELECT seller_id FROM stores WHERE store_id = ?', [storeId]);
    const sellerId = seller_id[0].seller_id;
    const [rows] = await db.execute('SELECT COUNT(*) AS total_orders FROM orders WHERE store_id = ?', [sellerId]);
    res.json({totalOrders: rows[0].total_orders});
});

app.get('/store/orders/:sellerId', async (req,res) => {
    const { sellerId } = req.params;
    const [store_id] = await db.execute('SELECT store_id FROM stores WHERE seller_id = ?', [sellerId]);
    const storeId = store_id[0].store_id;
    const [rows] = await db.execute('SELECT * FROM orders JOIN products WHERE orders.product_id=products.product_id AND orders.store_id = ? ORDER BY ordered_date DESC', [storeId]);
    res.json(rows);
});

app.get('/store/active_products/:sellerId', async (req,res) => {
    const { sellerId } = req.params;
    const [store_id] = await db.execute('SELECT store_id FROM stores WHERE seller_id = ?', [sellerId]);
    const storeId = store_id[0].store_id;
    const [rows] = await db.execute('SELECT COUNT(*) AS active_products FROM products WHERE store_id = ?', [storeId]);
    res.json({activeProducts: rows[0].active_products});
});

app.get('/store/orders/pending/:sellerId', async (req,res) => {
    const { sellerId } = req.params;
    const [store_id] = await db.execute('SELECT store_id FROM stores WHERE seller_id = ?', [sellerId]);
    const storeId = store_id[0].store_id;
    const [rows] = await db.execute('SELECT COUNT(*) AS pending_orders FROM orders WHERE store_id = ? AND order_status = "pending"', [storeId]);
    res.json({pendingOrders: rows[0].pending_orders});
});

app.post('/store/order/:user/payment', async (req,res) => {
    const {cartItems, phoneNumber, paymentMethod, payment_amount, transaction_id} = req.body;
    console.log(req.body,req.params.user);
    await db.execute('Insert into online_payment(store_id, username, sender_phone, payment_method, payment_amount, transaction_id) values (?, ?, ?, ?, ?, ?)', [cartItems[0].store_id, req.params.user, phoneNumber, paymentMethod.name, payment_amount, transaction_id]);
    res.status(200).send('Payment status updated');
});

app.post('/product/:id/review', async (req,res) => {
    const { id } = req.params;
    const { username, rating, comment } = req.body;
    const date = new Date();
    const date1=date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).replace(/ (\d{4})$/, ", $1");
    await db.execute('INSERT INTO reviews (product_id, reviewer, number_of_star, review_description, date) VALUES (?,?,?,?,?)', [id, username, rating, comment, date1]);
    res.status(200).send('Review submitted successfully');
});

app.get('/product/:id/reviews', async (req,res) => {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM reviews WHERE product_id = ? ORDER BY date DESC', [id]);
    res.json(rows);
});

app.get('/product/:id/ratings', async (req,res) => {
    const { id } = req.params;
    const [row5] = await db.execute('SELECT COUNT(*) AS total_ratings FROM reviews WHERE product_id = ? AND number_of_star = ?', [id, 5]);
    const [row4] = await db.execute('SELECT COUNT(*) AS total_ratings FROM reviews WHERE product_id = ? AND number_of_star = ?', [id, 4]);
    const [row3] = await db.execute('SELECT COUNT(*) AS total_ratings FROM reviews WHERE product_id = ? AND number_of_star = ?', [id, 3]);
    const [row2] = await db.execute('SELECT COUNT(*) AS total_ratings FROM reviews WHERE product_id = ? AND number_of_star = ?', [id, 2]);
    const [row1] = await db.execute('SELECT COUNT(*) AS total_ratings FROM reviews WHERE product_id = ? AND number_of_star = ?', [id, 1]);
    res.json({star1: row1[0].total_ratings, star2: row2[0].total_ratings, star3: row3[0].total_ratings, star4: row4[0].total_ratings, star5: row5[0].total_ratings});
});

app.get('/seller/store/:id', async (req,res) => {
    const { id } = req.params;
    console.log('Fetching store data for seller ID:', id);
    const [rows] = await db.execute('SELECT * FROM stores JOIN sellers ON stores.seller_id=sellers.seller_id WHERE stores.seller_id = ?', [id]);
    res.json(rows[0]);
});

app.post('/seller/store/update/:id' , async (req,res) => {
    const { id } = req.params;
    console.log('Received update request for seller ID:', id);
    const {store_name,business_type,description,address,website,phone,email} = req.body;
    console.log('Updating store data for seller ID:', req.body);
    console.log(store_name,business_type,description,phone,email,website,address);
    await db.execute('UPDATE stores SET store_name=?, business_type=?, description=?, address=?, website=? WHERE seller_id=?', [store_name,business_type,description,address,website,id]);
    await db.execute('UPDATE sellers SET email=?, phone=? WHERE seller_id=?', [email,phone,id]);
    res.status(200).send('Store information updated successfully');
});

app.post('/store/:id/addproduct', upload.single('productPicture'), async function (req, res, next) {
    const { id } = req.params;
    const [row] = await db.execute('SELECT store_id FROM stores WHERE seller_id = ?', [id]);
    const storeId = row[0].store_id;
    console.log(req.body);
    console.log(req.file);
    const {title,category,description,price,costPerItem,stock,warranty,returnPolicy,weight,shippingFee,height,length,width,status} = req.body;
    const productImagePath = req.file ? req.file.filename : null;
    const productImagePath1 = 'localhost:3000/uploads/' + productImagePath;
    const result = await db.execute(`INSERT INTO products (store_id,image, title, product_description, price, category, stock, warranty_period, return_policy, product_weight, length, height, width, shipping_fee, status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [storeId,productImagePath1,title,description,price,category,stock,warranty,returnPolicy,weight,shippingFee,length,height,width,status]);
    const product_id = result[0].insertId;
    await db.execute('Insert Into stocks (product_id, stock) values (?, ?)', [product_id, stock]);
    await db.execute('Insert Into product_price (product_id, buying_price, selling_price) values (?, ?, ?)', [product_id, costPerItem, price]);
    return res.status(200).send('Product added successfully');
})

app.get('/store/:sellerId/reviews', async (req,res) => {
    const { sellerId } = req.params;
    const [row] = await db.execute('SELECT reviewer,review_description,date,number_of_star FROM reviews JOIN products ON reviews.product_id=products.product_id JOIN sellers on products.store_id=products.store_id WHERE sellers.seller_id=?',[sellerId]);
    res.json(row);
});

app.get('/seller/orders/seller_id/:id', async (req,res) => {
    const { id } = req.params;
    const [store_id] = await db.execute('SELECT store_id FROM stores WHERE seller_id = ?', [id]);
    const storeId = store_id[0].store_id;
    const [rows] = await db.execute('SELECT * FROM orders JOIN products ON orders.product_id=products.product_id WHERE orders.store_id = ? ORDER BY ordered_date DESC', [storeId]);
    res.json(rows);
});

app.post('/seller/orders/:id/status', async (req,res) => {
    const { id } = req.params;
    const { status } = req.body;
    await db.execute('UPDATE orders SET order_status=? WHERE id=?', [status, id]);
    res.status(200).send('Order status updated successfully');
});

app.get('/seller/:sellerId/store/price', async (req,res) => {
    const { sellerId } = req.params;
    const [store_id] = await db.execute('SELECT store_id FROM stores WHERE seller_id = ?', [sellerId]);
    const storeId = store_id[0].store_id;
    const [rows] = await db.execute('SELECT product_price.product_id,buying_price,selling_price FROM product_price JOIN products ON product_price.product_id=products.product_id WHERE products.store_id = ?', [storeId]);
    res.json(rows);
});

app.get('/admin/recent-orders', async (req,res) => {
    const [rows] = await db.execute('SELECT * FROM orders JOIN products WHERE orders.product_id=products.product_id ORDER BY ordered_date DESC LIMIT 5');
    res.json(rows);
});

app.get('/seller/:id/store/inventory' , async (req,res) => {
    const { id } = req.params;
    const [store_id] = await db.execute('SELECT store_id FROM stores WHERE seller_id = ?', [id]);
    const storeId = store_id[0].store_id;
    const [rows] = await db.execute('SELECT * FROM products JOIN stocks ON products.product_id=stocks.product_id where products.store_id=?', [storeId]);
    res.json(rows);
});

app.post('/seller/:seller_id/store/inventory/:product_id', async (req,res) => {
    const { seller_id, product_id } = req.params;
    const { newStock } = req.body;
    console.log(product_id, JSON.parse(newStock));
});

// Admin Products API
app.get('/admin/products', async (req, res) => {
    try {
        const query = `
            SELECT 
                p.product_id AS id,
                p.product_id,
                p.store_id,
                s_name.store_name,
                p.title,
                p.category,
                p.price,
                p.product_description,
                p.image,
                p.warranty_period,
                p.return_policy,
                p.product_weight,
                p.length,
                p.width,
                p.height,
                p.shipping_fee,
                p.status AS db_status,
                COALESCE(stk.stock, p.stock, 0) AS stock,
                COALESCE(ord.total_sold, 0) AS sold,
                COALESCE(rev.avg_rating, 0) AS rating,
                COALESCE(rev.total_reviews, 0) AS reviews,
                p.created_at
            FROM products p
            LEFT JOIN stores s_name ON p.store_id = s_name.store_id
            LEFT JOIN (
                SELECT product_id, SUM(stock) AS stock 
                FROM stocks 
                GROUP BY product_id
            ) stk ON p.product_id = stk.product_id
            LEFT JOIN (
                SELECT product_id, SUM(quantity) AS total_sold 
                FROM orders 
                GROUP BY product_id
            ) ord ON p.product_id = ord.product_id
            LEFT JOIN (
                SELECT product_id, ROUND(AVG(number_of_star), 1) AS avg_rating, COUNT(*) AS total_reviews 
                FROM reviews 
                GROUP BY product_id
            ) rev ON p.product_id = rev.product_id
            ORDER BY p.product_id DESC
        `;
        const [rows] = await db.execute(query);
        const formatted = rows.map(item => {
            const stockNum = Number(item.stock) || 0;
            let status = 'in_stock';
            if (stockNum <= 0) {
                status = 'out_of_stock';
            } else if (stockNum <= 10) {
                status = 'low_stock';
            }

            let img = item.image || '';
            if (img && !img.startsWith('http://') && !img.startsWith('https://')) {
                img = 'http://' + img.replace(/^\/+/, '');
            }

            return {
                ...item,
                stock: stockNum,
                sold: Number(item.sold) || 0,
                rating: Number(item.rating) || 0,
                reviews: Number(item.reviews) || 0,
                status,
                image: img
            };
        });
        res.json(formatted);
    } catch (error) {
        console.error('Error fetching admin products:', error);
        res.status(500).json({ error: error.message });
    }
});

app.post('/admin/products/add', upload.single('productPicture'), async (req, res) => {
    try {
        const {
            title,
            category,
            description,
            price,
            stock,
            store_id,
            warranty_period,
            return_policy,
            product_weight,
            shipping_fee,
            length,
            width,
            height,
            image_url
        } = req.body;

        const storeId = store_id || 1;
        let finalImage = image_url || '';
        if (req.file) {
            finalImage = 'http://localhost:3000/uploads/' + req.file.filename;
        }

        const [result] = await db.execute(
            `INSERT INTO products (store_id, image, title, product_description, price, category, stock, warranty_period, return_policy, product_weight, length, height, width, shipping_fee, status) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')`,
            [
                storeId,
                finalImage,
                title,
                description || '',
                price || 0,
                category || 'Uncategorized',
                stock || 0,
                warranty_period || '',
                return_policy || '',
                product_weight || 0,
                length || 0,
                height || 0,
                width || 0,
                shipping_fee || 0
            ]
        );

        const newProductId = result.insertId;

        await db.execute('INSERT INTO stocks (product_id, stock) VALUES (?, ?)', [newProductId, stock || 0]);
        await db.execute('INSERT INTO product_price (product_id, buying_price, selling_price) VALUES (?, ?, ?)', [newProductId, price || 0, price || 0]);

        res.status(201).json({ message: 'Product added successfully', product_id: newProductId });
    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ error: error.message });
    }
});

app.put('/admin/products/:id', upload.single('productPicture'), async (req, res) => {
    try {
        const { id } = req.params;
        const {
            title,
            category,
            description,
            price,
            stock,
            status,
            warranty_period,
            return_policy,
            shipping_fee,
            image_url
        } = req.body;

        const [existing] = await db.execute('SELECT * FROM products WHERE product_id = ?', [id]);
        if (existing.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        let finalImage = existing[0].image;
        if (req.file) {
            finalImage = 'http://localhost:3000/uploads/' + req.file.filename;
        } else if (image_url) {
            finalImage = image_url;
        }

        const updatedTitle = title !== undefined ? title : existing[0].title;
        const updatedCategory = category !== undefined ? category : existing[0].category;
        const updatedDesc = description !== undefined ? description : existing[0].product_description;
        const updatedPrice = price !== undefined ? Number(price) : existing[0].price;
        const updatedStock = stock !== undefined ? Number(stock) : existing[0].stock;
        const updatedStatus = status || existing[0].status;

        await db.execute(
            `UPDATE products 
             SET title = ?, category = ?, product_description = ?, price = ?, stock = ?, image = ?, status = ?, warranty_period = COALESCE(?, warranty_period), return_policy = COALESCE(?, return_policy), shipping_fee = COALESCE(?, shipping_fee)
             WHERE product_id = ?`,
            [updatedTitle, updatedCategory, updatedDesc, updatedPrice, updatedStock, finalImage, updatedStatus, warranty_period || null, return_policy || null, shipping_fee || null, id]
        );

        const [stockRows] = await db.execute('SELECT * FROM stocks WHERE product_id = ?', [id]);
        if (stockRows.length > 0) {
            await db.execute('UPDATE stocks SET stock = ? WHERE product_id = ?', [updatedStock, id]);
        } else {
            await db.execute('INSERT INTO stocks (product_id, stock) VALUES (?, ?)', [id, updatedStock]);
        }

        const [priceRows] = await db.execute('SELECT * FROM product_price WHERE product_id = ?', [id]);
        if (priceRows.length > 0) {
            await db.execute('UPDATE product_price SET selling_price = ? WHERE product_id = ?', [updatedPrice, id]);
        } else {
            await db.execute('INSERT INTO product_price (product_id, buying_price, selling_price) VALUES (?, ?, ?)', [id, updatedPrice, updatedPrice]);
        }

        res.json({ message: 'Product updated successfully' });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ error: error.message });
    }
});

app.delete('/admin/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [orders] = await db.execute('SELECT COUNT(*) AS count FROM orders WHERE product_id = ?', [id]);
        if (orders[0].count > 0) {
            await db.execute("UPDATE products SET status = 'inactive', stock = 0 WHERE product_id = ?", [id]);
            await db.execute('UPDATE stocks SET stock = 0 WHERE product_id = ?', [id]);
            return res.json({ message: 'Product has order history; status set to inactive and stock set to 0', softDeleted: true });
        }

        await db.execute('DELETE FROM cart WHERE product_id = ?', [id]);
        await db.execute('DELETE FROM reviews WHERE product_id = ?', [id]);
        await db.execute('DELETE FROM stocks WHERE product_id = ?', [id]);
        await db.execute('DELETE FROM product_price WHERE product_id = ?', [id]);
        await db.execute('DELETE FROM products WHERE product_id = ?', [id]);

        res.json({ message: 'Product deleted successfully', softDeleted: false });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ error: error.message });
    }
});

// Admin Users API
app.get('/admin/users', async (req, res) => {
    try {
        const [customers] = await db.execute(`
            SELECT 
                c.id,
                c.full_name,
                c.username,
                c.email,
                c.phone_number,
                c.address,
                c.profile_picture,
                c.status,
                c.created_at,
                COALESCE(o.order_count, 0) AS orders,
                COALESCE(o.total_spent, 0) AS spent
            FROM customers c
            LEFT JOIN (
                SELECT username, COUNT(*) AS order_count, SUM(total_price) AS total_spent 
                FROM orders 
                GROUP BY username
            ) o ON c.username = o.username
            ORDER BY c.id DESC
        `);

        const [sellers] = await db.execute(`
            SELECT 
                s.seller_id AS id,
                s.full_name,
                s.username,
                s.email,
                s.phone AS phone_number,
                s.address,
                s.status,
                s.created_at,
                COALESCE(o.order_count, 0) AS orders,
                COALESCE(o.total_spent, 0) AS spent
            FROM sellers s
            LEFT JOIN stores st ON s.seller_id = st.seller_id
            LEFT JOIN (
                SELECT store_id, COUNT(*) AS order_count, SUM(total_price) AS total_spent 
                FROM orders 
                GROUP BY store_id
            ) o ON st.store_id = o.store_id
            ORDER BY s.seller_id DESC
        `);

        const [admins] = await db.execute(`
            SELECT 
                id,
                username,
                email,
                status,
                created_at
            FROM admin
            ORDER BY id DESC
        `);

        const allUsers = [
            ...customers.map(c => ({
                id: c.id,
                key_id: 'customer_' + c.id,
                full_name: c.full_name || c.username,
                username: c.username,
                email: c.email,
                phone_number: c.phone_number || 'N/A',
                address: c.address || 'N/A',
                role: 'customer',
                status: c.status || 'active',
                profile_picture: c.profile_picture || '',
                joinDate: c.created_at ? new Date(c.created_at).toISOString().split('T')[0] : '2025-01-01',
                orders: Number(c.orders) || 0,
                spent: '৳' + (Number(c.spent) || 0).toLocaleString(),
                spent_raw: Number(c.spent) || 0
            })),
            ...sellers.map(s => ({
                id: s.id,
                key_id: 'seller_' + s.id,
                full_name: s.full_name || s.username,
                username: s.username,
                email: s.email,
                phone_number: s.phone_number || 'N/A',
                address: s.address || 'N/A',
                role: 'seller',
                status: s.status || 'active',
                profile_picture: '',
                joinDate: s.created_at ? new Date(s.created_at).toISOString().split('T')[0] : '2025-01-01',
                orders: Number(s.orders) || 0,
                spent: '৳' + (Number(s.spent) || 0).toLocaleString(),
                spent_raw: Number(s.spent) || 0
            })),
            ...admins.map(a => ({
                id: a.id,
                key_id: 'admin_' + a.id,
                full_name: a.username ? a.username.toUpperCase() + ' (Admin)' : 'Admin User',
                username: a.username,
                email: a.email,
                phone_number: 'N/A',
                address: 'JKKNIU Mart HQ',
                role: 'admin',
                status: a.status || 'active',
                profile_picture: '',
                joinDate: a.created_at ? new Date(a.created_at).toISOString().split('T')[0] : '2025-01-01',
                orders: 0,
                spent: '৳0',
                spent_raw: 0
            }))
        ];

        res.json(allUsers);
    } catch (error) {
        console.error('Error fetching admin users:', error);
        res.status(500).json({ error: error.message });
    }
});

app.post('/admin/users/add', async (req, res) => {
    try {
        const { full_name, username, email, password, phone_number, address, role, status } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Username, email, and password are required' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userStatus = status || 'active';
        const userRole = (role || 'customer').toLowerCase();

        if (userRole === 'admin') {
            const [result] = await db.execute(
                'INSERT INTO admin (username, email, password, status) VALUES (?, ?, ?, ?)',
                [username, email, hashedPassword, userStatus]
            );
            return res.status(201).json({ message: 'Admin created successfully', id: result.insertId });
        } else if (userRole === 'seller') {
            const [result] = await db.execute(
                'INSERT INTO sellers (full_name, username, email, password, phone, address, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [full_name || username, username, email, hashedPassword, phone_number || '', address || '', userStatus]
            );
            return res.status(201).json({ message: 'Seller created successfully', id: result.insertId });
        } else {
            const [result] = await db.execute(
                'INSERT INTO customers (full_name, username, email, password, phone_number, address, profile_picture, `is_verified?`, status) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)',
                [full_name || username, username, email, hashedPassword, phone_number || '', address || '', '', userStatus]
            );
            return res.status(201).json({ message: 'Customer created successfully', id: result.insertId });
        }
    } catch (error) {
        console.error('Error adding user:', error);
        res.status(500).json({ error: error.message });
    }
});

app.put('/admin/users/:role/:id', async (req, res) => {
    try {
        const { role, id } = req.params;
        const { full_name, username, email, phone_number, address, status, password } = req.body;
        const userRole = role.toLowerCase();

        let passwordSql = '';
        const params = [];

        if (password && password.trim() !== '') {
            const hashedPassword = await bcrypt.hash(password, 10);
            passwordSql = ', password = ?';
            params.push(hashedPassword);
        }

        if (userRole === 'admin') {
            await db.execute(
                `UPDATE admin SET username = ?, email = ?, status = ? ${passwordSql} WHERE id = ?`,
                [username, email, status || 'active', ...params, id]
            );
        } else if (userRole === 'seller') {
            await db.execute(
                `UPDATE sellers SET full_name = ?, username = ?, email = ?, phone = ?, address = ?, status = ? ${passwordSql} WHERE seller_id = ?`,
                [full_name, username, email, phone_number, address, status || 'active', ...params, id]
            );
        } else {
            await db.execute(
                `UPDATE customers SET full_name = ?, username = ?, email = ?, phone_number = ?, address = ?, status = ? ${passwordSql} WHERE id = ?`,
                [full_name, username, email, phone_number, address, status || 'active', ...params, id]
            );
        }

        res.json({ message: 'User updated successfully' });
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: error.message });
    }
});

app.patch('/admin/users/:role/:id/status', async (req, res) => {
    try {
        const { role, id } = req.params;
        const { status } = req.body;
        const userRole = role.toLowerCase();

        if (userRole === 'admin') {
            await db.execute('UPDATE admin SET status = ? WHERE id = ?', [status, id]);
        } else if (userRole === 'seller') {
            await db.execute('UPDATE sellers SET status = ? WHERE seller_id = ?', [status, id]);
        } else {
            await db.execute('UPDATE customers SET status = ? WHERE id = ?', [status, id]);
        }

        res.json({ message: 'User status updated to ' + status });
    } catch (error) {
        console.error('Error updating user status:', error);
        res.status(500).json({ error: error.message });
    }
});

app.delete('/admin/users/:role/:id', async (req, res) => {
    try {
        const { role, id } = req.params;
        const userRole = role.toLowerCase();

        if (userRole === 'admin') {
            const [adminCount] = await db.execute('SELECT COUNT(*) AS count FROM admin');
            if (adminCount[0].count <= 1) {
                return res.status(400).json({ error: 'Cannot delete the only admin user' });
            }
            await db.execute('DELETE FROM admin WHERE id = ?', [id]);
            return res.json({ message: 'Admin deleted successfully' });
        } else if (userRole === 'seller') {
            const [stores] = await db.execute('SELECT store_id FROM stores WHERE seller_id = ?', [id]);
            if (stores.length > 0) {
                await db.execute("UPDATE sellers SET status = 'banned' WHERE seller_id = ?", [id]);
                return res.json({ message: 'Seller has active stores; account set to banned', softDeleted: true });
            }
            await db.execute('DELETE FROM sellers WHERE seller_id = ?', [id]);
            return res.json({ message: 'Seller deleted successfully' });
        } else {
            const [customer] = await db.execute('SELECT username FROM customers WHERE id = ?', [id]);
            if (customer.length > 0) {
                const [orders] = await db.execute('SELECT COUNT(*) AS count FROM orders WHERE username = ?', [customer[0].username]);
                if (orders[0].count > 0) {
                    await db.execute("UPDATE customers SET status = 'banned' WHERE id = ?", [id]);
                    return res.json({ message: 'Customer has order history; account set to banned', softDeleted: true });
                }
                await db.execute('DELETE FROM cart WHERE username = ?', [customer[0].username]);
            }
            await db.execute('DELETE FROM customers WHERE id = ?', [id]);
            return res.json({ message: 'Customer deleted successfully' });
        }
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: error.message });
    }
});

// Admin Orders Management
app.get('/admin/orders', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT 
                o.id,
                o.store_id,
                st.store_name,
                o.full_name,
                o.username,
                c.email AS customer_email,
                o.phone,
                o.street_address,
                o.city,
                o.state_or_division,
                o.zip_code,
                o.country,
                o.product_id,
                p.title AS product_name,
                p.image AS product_image,
                p.price AS unit_price,
                o.quantity,
                o.total_price AS total,
                o.order_status AS status,
                o.payment_option AS paymentMethod,
                o.payment_status AS paymentStatus,
                o.ordered_date AS date
            FROM orders o
            LEFT JOIN products p ON o.product_id = p.product_id
            LEFT JOIN customers c ON o.username = c.username
            LEFT JOIN stores st ON o.store_id = st.store_id
            ORDER BY o.ordered_date DESC, o.id DESC
        `);

        const formattedOrders = rows.map(o => {
            const productImage = o.product_image 
                ? (o.product_image.startsWith('http') ? o.product_image : `http://localhost:3000/uploads/${o.product_image}`)
                : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200';

            const addressParts = [
                o.street_address,
                o.city,
                o.state_or_division,
                o.zip_code,
                o.country
            ].filter(Boolean);

            let paymentMethodFormatted = 'Cash on Delivery';
            if (o.paymentMethod === 'onlinePayment') paymentMethodFormatted = 'Online Payment';
            else if (o.paymentMethod === 'bkash') paymentMethodFormatted = 'bKash';
            else if (o.paymentMethod === 'nagad') paymentMethodFormatted = 'Nagad';
            else if (o.paymentMethod === 'creditCard') paymentMethodFormatted = 'Credit Card';
            else if (o.paymentMethod) paymentMethodFormatted = o.paymentMethod;

            const paymentStatusFormatted = o.paymentStatus || (o.paymentMethod === 'onlinePayment' ? 'paid' : (o.status === 'delivered' ? 'paid' : 'unpaid'));

            return {
                id: o.id,
                orderCode: `ORD-${String(o.id).padStart(4, '0')}`,
                customer: {
                    name: o.full_name || o.username || 'Valued Customer',
                    username: o.username || 'unknown',
                    email: o.customer_email || (o.username ? `${o.username}@jkkniu-mart.com` : 'customer@example.com'),
                    phone: o.phone || 'N/A',
                    address: addressParts.length > 0 ? addressParts.join(', ') : 'Not provided'
                },
                store: {
                    id: o.store_id || 1,
                    name: o.store_name || 'JKKNIU Mart'
                },
                items: [
                    {
                        product_id: o.product_id,
                        name: o.product_name || `Product #${o.product_id}`,
                        quantity: Number(o.quantity) || 1,
                        price: Number(o.unit_price) || (Number(o.total) / (Number(o.quantity) || 1)),
                        image: productImage
                    }
                ],
                total: Number(o.total) || 0,
                status: (o.status || 'pending').toLowerCase(),
                date: o.date ? new Date(o.date).toLocaleString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                }) : 'Recently',
                rawDate: o.date || new Date().toISOString(),
                paymentMethod: paymentMethodFormatted,
                paymentStatus: paymentStatusFormatted,
                trackingNumber: `TRK${String(o.id).padStart(6, '0')}`
            };
        });

        res.json(formattedOrders);
    } catch (error) {
        console.error('Error fetching admin orders:', error);
        res.status(500).json({ error: error.message });
    }
});

app.patch('/admin/orders/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, paymentStatus } = req.body;

        if (!status) {
            return res.status(400).json({ error: 'Status is required' });
        }

        let query = 'UPDATE orders SET order_status = ?';
        const params = [status.toLowerCase()];

        if (paymentStatus) {
            query += ', payment_status = ?';
            params.push(paymentStatus.toLowerCase());
        } else if (status.toLowerCase() === 'delivered') {
            query += ', payment_status = "paid"';
        }

        query += ' WHERE id = ?';
        params.push(id);

        await db.execute(query, params);
        res.json({ message: 'Order status updated successfully', id, status });
    } catch (error) {
        console.error('Error updating order status:', error);
        res.status(500).json({ error: error.message });
    }
});

app.put('/admin/orders/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, paymentStatus } = req.body;

        if (!status) {
            return res.status(400).json({ error: 'Status is required' });
        }

        let query = 'UPDATE orders SET order_status = ?';
        const params = [status.toLowerCase()];

        if (paymentStatus) {
            query += ', payment_status = ?';
            params.push(paymentStatus.toLowerCase());
        } else if (status.toLowerCase() === 'delivered') {
            query += ', payment_status = "paid"';
        }

        query += ' WHERE id = ?';
        params.push(id);

        await db.execute(query, params);
        res.json({ message: 'Order status updated successfully', id, status });
    } catch (error) {
        console.error('Error updating order status:', error);
        res.status(500).json({ error: error.message });
    }
});

app.delete('/admin/orders/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.execute('DELETE FROM orders WHERE id = ?', [id]);
        res.json({ message: 'Order deleted successfully' });
    } catch (error) {
        console.error('Error deleting order:', error);
        res.status(500).json({ error: error.message });
    }
});

// Admin Categories Management
app.get('/admin/categories', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT 
                c.id,
                c.name,
                c.description,
                c.icon,
                c.status,
                c.created_at,
                COUNT(DISTINCT p.product_id) AS products,
                COALESCE(SUM(CASE WHEN o.order_status != 'cancelled' THEN o.total_price ELSE 0 END), 0) AS sales
            FROM categories c
            LEFT JOIN products p ON TRIM(LOWER(c.name)) = TRIM(LOWER(p.category))
            LEFT JOIN orders o ON p.product_id = o.product_id
            GROUP BY c.id, c.name, c.description, c.icon, c.status, c.created_at
            ORDER BY c.id ASC
        `);

        const formatted = rows.map(c => ({
            id: c.id,
            name: c.name,
            description: c.description || '',
            icon: c.icon || c.name,
            status: c.status || 'active',
            products: Number(c.products) || 0,
            sales: Number(c.sales) || 0,
            created_at: c.created_at
        }));

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching admin categories:', error);
        res.status(500).json({ error: error.message });
    }
});

app.post('/admin/categories', async (req, res) => {
    try {
        const { name, description, icon, status } = req.body;
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Category name is required' });
        }

        const [existing] = await db.execute('SELECT id FROM categories WHERE TRIM(LOWER(name)) = TRIM(LOWER(?))', [name.trim()]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'A category with this name already exists' });
        }

        const [result] = await db.execute(
            'INSERT INTO categories (name, description, icon, status) VALUES (?, ?, ?, ?)',
            [name.trim(), description || '', icon || name.trim(), status || 'active']
        );

        res.status(201).json({
            message: 'Category created successfully',
            id: result.insertId,
            category: {
                id: result.insertId,
                name: name.trim(),
                description: description || '',
                icon: icon || name.trim(),
                status: status || 'active',
                products: 0,
                sales: 0
            }
        });
    } catch (error) {
        console.error('Error creating category:', error);
        res.status(500).json({ error: error.message });
    }
});

app.put('/admin/categories/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, icon, status } = req.body;
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Category name is required' });
        }

        const [oldCat] = await db.execute('SELECT name FROM categories WHERE id = ?', [id]);
        if (oldCat.length === 0) {
            return res.status(404).json({ error: 'Category not found' });
        }

        const [existing] = await db.execute('SELECT id FROM categories WHERE TRIM(LOWER(name)) = TRIM(LOWER(?)) AND id != ?', [name.trim(), id]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'A category with this name already exists' });
        }

        await db.execute(
            'UPDATE categories SET name = ?, description = ?, icon = ?, status = ? WHERE id = ?',
            [name.trim(), description || '', icon || name.trim(), status || 'active', id]
        );

        if (oldCat[0].name !== name.trim()) {
            await db.execute('UPDATE products SET category = ? WHERE category = ?', [name.trim(), oldCat[0].name]);
        }

        res.json({ message: 'Category updated successfully' });
    } catch (error) {
        console.error('Error updating category:', error);
        res.status(500).json({ error: error.message });
    }
});

app.patch('/admin/categories/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({ error: 'Status is required' });
        }

        await db.execute('UPDATE categories SET status = ? WHERE id = ?', [status, id]);
        res.json({ message: `Category status updated to ${status}`, id, status });
    } catch (error) {
        console.error('Error updating category status:', error);
        res.status(500).json({ error: error.message });
    }
});

app.delete('/admin/categories/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [cat] = await db.execute('SELECT name FROM categories WHERE id = ?', [id]);
        if (cat.length === 0) {
            return res.status(404).json({ error: 'Category not found' });
        }

        const [prods] = await db.execute('SELECT COUNT(*) AS count FROM products WHERE category = ?', [cat[0].name]);
        if (prods[0].count > 0) {
            return res.status(400).json({ 
                error: `Cannot delete category "${cat[0].name}" because it currently has ${prods[0].count} product(s) assigned to it. Please reassign or remove those products first.` 
            });
        }

        await db.execute('DELETE FROM categories WHERE id = ?', [id]);
        res.json({ message: 'Category deleted successfully' });
    } catch (error) {
        console.error('Error deleting category:', error);
        res.status(500).json({ error: error.message });
    }
});

app.get('/admin/categories/:name/products', async (req, res) => {
    try {
        const { name } = req.params;
        const [rows] = await db.execute('SELECT * FROM products WHERE TRIM(LOWER(category)) = TRIM(LOWER(?))', [name]);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching category products:', error);
        res.status(500).json({ error: error.message });
    }
});

// Admin Stores Management
app.get('/admin/stores', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT 
                s.store_id AS id,
                s.seller_id,
                s.store_name AS name,
                s.business_type,
                s.description,
                s.logo,
                s.banner,
                s.address,
                s.website,
                s.tax_id,
                s.return_policy,
                s.shipping_policy,
                COALESCE(s.status, 'active') AS status,
                s.created_at AS joined,
                sel.full_name AS owner,
                sel.email,
                sel.phone,
                sel.username AS seller_username,
                COUNT(DISTINCT p.product_id) AS products,
                COALESCE(SUM(CASE WHEN o.order_status != 'cancelled' THEN o.total_price ELSE 0 END), 0) AS sales,
                COUNT(DISTINCT r.id) AS reviews,
                COALESCE(ROUND(AVG(r.number_of_star), 1), 5.0) AS rating
            FROM stores s
            LEFT JOIN sellers sel ON s.seller_id = sel.seller_id
            LEFT JOIN products p ON s.store_id = p.store_id
            LEFT JOIN orders o ON s.store_id = o.store_id
            LEFT JOIN reviews r ON p.product_id = r.product_id
            GROUP BY s.store_id, s.seller_id, s.store_name, s.business_type, s.description, s.logo, s.banner, s.address, s.website, s.tax_id, s.return_policy, s.shipping_policy, s.status, s.created_at, sel.full_name, sel.email, sel.phone, sel.username
            ORDER BY s.store_id ASC
        `);

        const formatted = rows.map(s => {
            const logoUrl = s.logo 
                ? (s.logo.startsWith('http') ? s.logo : `http://localhost:3000/uploads/${s.logo}`)
                : 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400';
            const bannerUrl = s.banner 
                ? (s.banner.startsWith('http') ? s.banner : `http://localhost:3000/uploads/${s.banner}`)
                : 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800';

            return {
                id: s.id,
                seller_id: s.seller_id,
                name: s.name || 'Unnamed Store',
                owner: s.owner || s.seller_username || 'Vendor',
                email: s.email || 'N/A',
                phone: s.phone || 'N/A',
                address: s.address || 'Not specified',
                business_type: s.business_type || 'Retail',
                description: s.description || '',
                products: Number(s.products) || 0,
                sales: Number(s.sales) || 0,
                rating: Number(s.rating) || 5.0,
                reviews: Number(s.reviews) || 0,
                status: s.status || 'active',
                joined: s.joined ? new Date(s.joined).toISOString().split('T')[0] : '2025-01-01',
                image: bannerUrl,
                logo: logoUrl,
                website: s.website || '',
                tax_id: s.tax_id || '',
                return_policy: s.return_policy || '',
                shipping_policy: s.shipping_policy || ''
            };
        });

        res.json(formatted);
    } catch (error) {
        console.error('Error fetching admin stores:', error);
        res.status(500).json({ error: error.message });
    }
});

app.get('/admin/sellers-list', async (req, res) => {
    try {
        const [sellers] = await db.execute('SELECT seller_id, full_name, username, email, phone FROM sellers ORDER BY full_name ASC');
        res.json(sellers);
    } catch (error) {
        console.error('Error fetching sellers list:', error);
        res.status(500).json({ error: error.message });
    }
});

app.post('/admin/stores', async (req, res) => {
    try {
        const { name, seller_id, business_type, description, address, website, status } = req.body;
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Store name is required' });
        }

        const [result] = await db.execute(
            `INSERT INTO stores (seller_id, store_name, business_type, description, address, website, status) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [seller_id || null, name.trim(), business_type || 'individual', description || '', address || '', website || '', status || 'active']
        );

        res.status(201).json({ message: 'Store created successfully', id: result.insertId });
    } catch (error) {
        console.error('Error creating store:', error);
        res.status(500).json({ error: error.message });
    }
});

app.put('/admin/stores/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, seller_id, business_type, description, address, website, status } = req.body;
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Store name is required' });
        }

        let query = 'UPDATE stores SET store_name = ?, business_type = ?, description = ?, address = ?, website = ?, status = ?';
        const params = [name.trim(), business_type || 'individual', description || '', address || '', website || '', status || 'active'];

        if (seller_id) {
            query += ', seller_id = ?';
            params.push(seller_id);
        }

        query += ' WHERE store_id = ?';
        params.push(id);

        await db.execute(query, params);
        res.json({ message: 'Store updated successfully' });
    } catch (error) {
        console.error('Error updating store:', error);
        res.status(500).json({ error: error.message });
    }
});

app.patch('/admin/stores/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({ error: 'Status is required' });
        }

        await db.execute('UPDATE stores SET status = ? WHERE store_id = ?', [status.toLowerCase(), id]);
        res.json({ message: `Store status updated to ${status}`, id, status });
    } catch (error) {
        console.error('Error updating store status:', error);
        res.status(500).json({ error: error.message });
    }
});

app.delete('/admin/stores/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [products] = await db.execute('SELECT COUNT(*) AS count FROM products WHERE store_id = ?', [id]);
        if (products[0].count > 0) {
            await db.execute("UPDATE stores SET status = 'suspended' WHERE store_id = ?", [id]);
            return res.json({ 
                message: `Store has ${products[0].count} products. It has been marked as suspended to protect existing orders and products.`, 
                suspended: true 
            });
        }

        await db.execute('DELETE FROM stores WHERE store_id = ?', [id]);
        res.json({ message: 'Store deleted successfully' });
    } catch (error) {
        console.error('Error deleting store:', error);
        res.status(500).json({ error: error.message });
    }
});

app.get('/admin/stores/:id/products', async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.execute('SELECT * FROM products WHERE store_id = ? ORDER BY product_id DESC', [id]);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching store products:', error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})