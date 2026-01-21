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
    const row = await db.execute('SELECT name FROM categories');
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
    const token =jwt.sign({ id: user.id, email: user.email,user_type: userType }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: "lax",
        expires: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000)
    });
    return res.redirect('http://localhost:5173/');
  });

app.get('/user', async (req, res) => {
    const token = req.cookies.token;
    console.log(token);
    if (!token) {
        return res.status(401).send('Unauthorized');
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);
        if(decoded.user_type==='admin'){
            const [adminRows] = await db.execute('SELECT id, email, username FROM admin WHERE id = ?', [decoded.id]);
            if (adminRows.length === 0) {
                return res.status(404).send('User not found');
            }
            adminRows[0].user_type = decoded.user_type;
            return res.json(adminRows[0]);
        }
        else if(decoded.user_type==='seller'){
            const [sellerRows] = await db.execute('SELECT * FROM sellers WHERE seller_id = ?', [decoded.id]);
            if (sellerRows.length === 0) {
                return res.status(404).send('User not found');
            }
            sellerRows[0].user_type = decoded.user_type;
            return res.json(sellerRows[0]);
        }
        const [rows] = await db.execute('SELECT id, full_name, username, email, address, phone_number, profile_picture FROM customers WHERE id = ?', [decoded.id]);
        if (rows.length === 0) {
            return res.status(404).send('User not found');
        }
        rows[0].user_type = decoded.user_type;
        return res.json(rows[0]);
        
    } catch (err) {
        return res.status(401).send('Unauthorized');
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
    const token =jwt.sign({ id: user.id, email: user.email,user_type: userType }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: "lax",
        expires: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000)
    });
    return res.redirect('http://localhost:5173/admin');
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
    const token =jwt.sign({ id: user.seller_id, email: user.email,user_type: userType }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.cookie('token', token, {
        httpOnly: true,
        sameSite: "lax",
        expires: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000)
    });
    return res.redirect('http://localhost:5173/seller');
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

app.get('/:user/orders', async (req,res) => {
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

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})