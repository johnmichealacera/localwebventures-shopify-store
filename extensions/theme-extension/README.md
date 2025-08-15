# 🎨 Theme App Extension

This theme extension allows your Shopify app to customize the store's appearance and add dynamic content directly to the customer-facing website.

## 🚀 What This Extension Does

### **Product Recommendations Block**
- Shows related products based on the current product
- Displays dynamic recommendations from your app
- Customizable appearance and behavior
- Responsive design for all devices

### **Product Badge Block**
- Adds dynamic badges to products (inventory, sale, new, featured)
- Automatically positions badges on product images
- Customizable colors and text
- Smart display logic (only shows when relevant)

### **Star Rating Block**
- Displays product ratings with visual stars
- Shows recommendation text for highly-rated products
- Customizable star colors and appearance

## 🔧 How to Use

### **1. Install the Extension**
The extension is automatically installed when you run:
```bash
shopify app dev
```

### **2. Add Blocks to Your Theme**
In your Shopify theme editor:

1. Go to **Online Store → Themes → Customize**
2. Select a template (e.g., Product page)
3. Click **Add section**
4. Choose one of your app blocks:
   - **Product Recommendations**
   - **Product Badge**
   - **Star Rating**

### **3. Configure Block Settings**
Each block has customizable settings:

#### **Product Recommendations**
- Heading text and color
- Recommendation reason
- Demo mode (for testing)
- Call-to-action button
- Button colors and text

#### **Product Badge**
- Badge type (inventory, sale, new, featured, custom)
- Badge position (top-left, top-right, bottom-left, bottom-right)
- Custom text, colors, and background

#### **Star Rating**
- Star color
- Rating display options

## 🔗 How It Connects to Your App

### **Data Flow**
1. **Your App** stores data (ratings, recommendations, inventory)
2. **Theme Extension** reads this data via JavaScript
3. **Store Website** displays dynamic content to customers

### **JavaScript Integration**
The extension includes `app-integration.js` that:
- Fetches data from your app's API endpoints
- Updates the store appearance in real-time
- Tracks user interactions for analytics
- Handles cart updates and product changes

### **API Endpoints Your App Should Provide**
```javascript
// Product data endpoint
POST /apps/localwebventures-store/api/product-data
{
  "product_id": "product-handle",
  "shop": "shop-domain"
}

// Collection data endpoint
POST /apps/localwebventures-store/api/collection-data
{
  "collection_id": "collection-handle",
  "shop": "shop-domain"
}

// Cart data endpoint
POST /apps/localwebventures-store/api/cart-data
{
  "shop": "shop-domain"
}

// Home page data endpoint
POST /apps/localwebventures-store/api/home-data
{
  "shop": "shop-domain"
}

// Tracking endpoint
POST /apps/localwebventures-store/api/track
{
  "product_id": "product-handle",
  "action": "view|add_to_cart|purchase",
  "shop": "shop-domain",
  "timestamp": 1234567890
}
```

## 🎯 Example Use Cases

### **E-commerce Store**
- Show personalized product recommendations
- Display inventory status badges
- Highlight new or featured products
- Show customer ratings and reviews

### **Subscription Business**
- Display subscription options
- Show member-only badges
- Highlight recurring delivery benefits

### **B2B Store**
- Show bulk pricing badges
- Display minimum order quantities
- Highlight business account benefits

## 🛠️ Customization

### **Modifying Block Appearance**
Edit the CSS in `assets/app-styles.css` to:
- Change colors and fonts
- Adjust spacing and layout
- Add animations and effects
- Customize responsive behavior

### **Adding New Blocks**
1. Create a new `.liquid` file in the `blocks/` directory
2. Follow the schema structure for settings
3. Add corresponding CSS styles
4. Update the JavaScript integration if needed

### **Modifying JavaScript Logic**
Edit `assets/app-integration.js` to:
- Add new API endpoints
- Implement custom business logic
- Add new tracking events
- Customize update behavior

## 📱 Responsive Design

All blocks are designed to work on:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

The CSS automatically adjusts:
- Grid layouts
- Font sizes
- Spacing and padding
- Badge positioning

## 🌙 Dark Mode Support

The extension automatically supports dark mode when:
- User's system preference is set to dark
- Store theme has dark mode enabled
- CSS custom properties are available

## 🚀 Performance Features

### **Lazy Loading**
- Content loads only when needed
- Images are optimized for performance
- Minimal impact on page load speed

### **Caching**
- API responses can be cached
- Static content is optimized
- Minimal re-renders

### **Error Handling**
- Graceful fallbacks for failed API calls
- User-friendly error messages
- Non-blocking error states

## 🔍 Testing Your Extension

### **Local Development**
1. Run `shopify app dev`
2. Install app in development store
3. Add blocks to theme
4. Test functionality

### **Testing Different Scenarios**
- Test with various product types
- Verify responsive behavior
- Check error handling
- Test API integration

### **Debugging**
- Check browser console for errors
- Verify API endpoints are working
- Test with different store themes
- Validate data flow

## 📚 Resources

### **Shopify Documentation**
- [Theme App Extensions](https://shopify.dev/docs/apps/online-store/theme-app-extensions)
- [Liquid Template Language](https://shopify.dev/docs/themes/liquid)
- [App Blocks](https://shopify.dev/docs/apps/online-store/theme-app-extensions/getting-started)

### **Development Tools**
- [Shopify CLI](https://shopify.dev/docs/apps/tools/cli)
- [Theme Kit](https://shopify.dev/docs/themes/tools/theme-kit)
- [Liquid Cheat Sheet](https://www.shopify.ca/partners/shopify-cheat-sheet)

## 🤝 Support

### **Common Issues**
1. **Blocks not appearing**: Check theme compatibility
2. **API errors**: Verify endpoint URLs and authentication
3. **Styling issues**: Check CSS conflicts with theme
4. **Performance problems**: Optimize API calls and caching

### **Getting Help**
- Check the Shopify documentation
- Review the code comments
- Test with different scenarios
- Contact your development team

## 🔄 Updates and Maintenance

### **Keeping Updated**
- Regularly update your app's API endpoints
- Monitor performance and user feedback
- Test with new Shopify features
- Update styling for new themes

### **Version Control**
- Track changes to theme extensions
- Test updates in development stores
- Deploy changes gradually
- Monitor for any issues

---

**Happy customizing! 🎉**

Your theme extension is now ready to make your Shopify store more dynamic and engaging for customers.
