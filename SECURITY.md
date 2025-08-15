# 🔒 Security Guide for Shopify App Development

## 🚨 **CRITICAL: Never Commit These Files**

### **Environment Variables (.env files)**
```bash
# ❌ NEVER commit these files:
.env
.env.local
.env.production
.env.staging
```

**Why?** These contain:
- Shopify API keys and secrets
- Database passwords
- Third-party service credentials
- Production URLs and settings

### **Database Files**
```bash
# ❌ NEVER commit these files:
*.sqlite
*.sqlite-journal
*.db
/prisma/dev.sqlite
```

**Why?** These contain:
- Development data
- Potentially sensitive test information
- Large binary files that bloat the repository

### **Shopify Configuration Files**
```bash
# ❌ NEVER commit these files:
.shopify/*
.shopify.lock
```

**Why?** These contain:
- App-specific configuration
- Development store information
- Temporary build files

## ✅ **Safe to Version Control**

### **Source Code**
- React/Remix components
- Theme extension files (Liquid, CSS, JS)
- TypeScript/JavaScript files
- Configuration files (package.json, tsconfig.json)

### **Documentation**
- README files
- API documentation
- Development guides
- Security documentation (like this file)

### **Build Configuration**
- Vite configuration
- Prisma schema
- ESLint/Prettier config
- GitHub Actions workflows

## 🛡️ **Security Best Practices**

### **1. Environment Variables**
```bash
# ✅ Create .env.example (safe to commit)
cp .env .env.example

# ✅ Edit .env.example to remove real values
SHOPIFY_API_KEY=your_api_key_here
SHOPIFY_API_SECRET=your_secret_here

# ✅ Keep .env (with real values) in .gitignore
```

### **2. Database Security**
```bash
# ✅ Use environment variables for database URLs
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# ✅ Never hardcode credentials in source code
# ❌ Bad: DATABASE_URL="postgresql://admin:password123@localhost:5432/prod_db"
```

### **3. API Key Management**
```bash
# ✅ Use environment variables
const apiKey = process.env.SHOPIFY_API_KEY;

# ❌ Never hardcode in source
# const apiKey = "91b5be5bd51729d343fa03e59f430c25";
```

### **4. Shopify App Credentials**
```bash
# ✅ Store in environment variables
SHOPIFY_API_KEY=your_key
SHOPIFY_API_SECRET=your_secret
SHOPIFY_SCOPES=write_products,read_orders

# ❌ Never commit to repository
```

## 🔐 **Deployment Security**

### **Development Environment**
```bash
# ✅ Use .env for local development
npm run dev

# ✅ Check .gitignore includes .env
git status  # Should not show .env
```

### **Production Environment**
```bash
# ✅ Set environment variables on hosting platform
# Heroku, Vercel, Railway, etc.

# ✅ Use production database
DATABASE_URL="postgresql://prod_user:prod_pass@prod_host:5432/prod_db"

# ✅ Enable HTTPS only
NODE_ENV=production
```

### **CI/CD Pipeline**
```bash
# ✅ Use GitHub Secrets for sensitive data
# Settings → Secrets and variables → Actions

# ✅ Example workflow:
- name: Deploy to production
  env:
    SHOPIFY_API_KEY: ${{ secrets.SHOPIFY_API_KEY }}
    SHOPIFY_API_SECRET: ${{ secrets.SHOPIFY_API_SECRET }}
```

## 🚀 **Safe to Push to GitHub**

### **What You Can Safely Commit:**
```bash
# ✅ Source code
git add app/
git add extensions/
git add prisma/schema.prisma
git add package.json
git add tsconfig.json

# ✅ Configuration (without secrets)
git add .gitignore
git add env.example
git add README.md
git add SECURITY.md

# ✅ Build configuration
git add vite.config.ts
git add .eslintrc.cjs
git add .prettierignore
```

### **What to Check Before Pushing:**
```bash
# ✅ Check what will be committed
git status

# ✅ Review staged changes
git diff --cached

# ✅ Ensure no secrets are included
git diff --cached | grep -i "key\|secret\|password\|token"
```

## 🔍 **Security Checklist**

Before pushing to GitHub, verify:

- [ ] `.env` file is in `.gitignore`
- [ ] No API keys in source code
- [ ] No database credentials hardcoded
- [ ] No production URLs in source
- [ ] `.shopify/` directory is ignored
- [ ] Database files are ignored
- [ ] `env.example` is created and committed
- [ ] `SECURITY.md` is committed

## 🆘 **If You Accidentally Commit Secrets**

### **Immediate Actions:**
1. **Revoke the exposed credentials immediately**
2. **Generate new API keys**
3. **Update all environments**
4. **Force push to remove from history**

### **Remove from Git History:**
```bash
# Remove file from all commits
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all

# Force push to remote
git push origin --force --all
```

## 📚 **Additional Resources**

- [Shopify App Security Best Practices](https://shopify.dev/docs/apps/best-practices/security)
- [GitHub Security Best Practices](https://docs.github.com/en/code-security)
- [Environment Variables Best Practices](https://12factor.net/config)
- [Database Security Guidelines](https://owasp.org/www-project-top-ten/)

## 🎯 **Summary**

**YES, you can safely push your Shopify app to GitHub** as long as you:

1. ✅ **Never commit `.env` files**
2. ✅ **Never commit database files**
3. ✅ **Never commit Shopify credentials**
4. ✅ **Use environment variables for secrets**
5. ✅ **Follow the security checklist above**

Your app code, theme extensions, and configuration are **completely safe** to version control. The sensitive information stays in environment variables that are never committed to the repository.

**Happy coding, and stay secure! 🔒✨**
