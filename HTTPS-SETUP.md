# HTTPS Setup Guide for AWS Elastic Beanstalk

## Prerequisites

Before enabling HTTPS, you need:
1. A registered domain name (e.g., example.com)
2. Access to your domain's DNS settings
3. AWS Elastic Beanstalk environment already deployed

## Step 1: Request SSL Certificate from AWS Certificate Manager

1. **Open AWS Certificate Manager (ACM)**
   - Go to AWS Console → Certificate Manager
   - Select the same region as your Elastic Beanstalk application (e.g., eu-west-1)

2. **Request a certificate**
   ```
   - Click "Request a certificate"
   - Choose "Request a public certificate"
   - Domain name: yourdomain.com
   - Add another name: www.yourdomain.com (optional)
   - Validation method: DNS validation (recommended)
   - Click "Request"
   ```

3. **Validate the certificate**
   - Click on your certificate request
   - Click "Create records in Route 53" (if using Route 53)
   - OR manually add the CNAME records to your DNS provider
   - Wait for validation (can take 5-30 minutes)

## Step 2: Configure Elastic Beanstalk Load Balancer for HTTPS

### Option A: Using AWS Console (Recommended for first time)

1. **Navigate to your environment**
   ```
   AWS Console → Elastic Beanstalk → Environments → backtester-env
   ```

2. **Configure Load Balancer**
   ```
   - Click "Configuration" in left sidebar
   - Find "Load balancer" section → Click "Edit"
   - Scroll to "Listeners" section
   - Click "Add listener"
   ```

3. **Add HTTPS Listener**
   ```
   - Port: 443
   - Protocol: HTTPS
   - SSL certificate: Select your ACM certificate
   - SSL policy: (leave default or choose latest)
   - Click "Add"
   ```

4. **Optional: Disable HTTP or keep both**
   - Keep HTTP listener on port 80 (we'll redirect it later)
   - OR remove it if you only want HTTPS

5. **Save changes**
   - Scroll down and click "Apply"
   - Wait for environment update (2-5 minutes)

### Option B: Using EB CLI

```bash
# Add HTTPS listener with your certificate ARN
eb config

# In the editor, find and modify the listeners section:
aws:elbv2:listener:443:
  Protocol: HTTPS
  SSLCertificateArns: arn:aws:acm:region:account-id:certificate/certificate-id
  SSLPolicy: ELBSecurityPolicy-2016-08
```

## Step 3: Set Up HTTP to HTTPS Redirect

The redirect configuration is already included in `.ebextensions/https-redirect.config`.

If you need to modify it, edit that file to adjust the redirect rules.

## Step 4: Point Your Domain to Elastic Beanstalk

1. **Get your environment URL**
   ```bash
   eb status
   ```
   Look for "CNAME" - it will be something like: backtester-env.xxxxxx.eu-west-1.elasticbeanstalk.com

2. **Update DNS Records**

   **If using Route 53:**
   ```
   - Go to Route 53 → Hosted zones → your domain
   - Create record:
     - Name: (leave blank for root domain) or "www"
     - Type: A
     - Alias: Yes
     - Alias target: Your EB environment
     - Click "Create"
   ```

   **If using another DNS provider:**
   ```
   - Add CNAME record:
     - Name: www
     - Value: backtester-env.xxxxxx.eu-west-1.elasticbeanstalk.com
     - TTL: 300
   ```

## Step 5: Test HTTPS

1. **Wait for DNS propagation** (5-30 minutes)

2. **Test your site**
   ```
   https://yourdomain.com
   ```

3. **Verify redirect**
   ```bash
   curl -I http://yourdomain.com
   # Should return 301 redirect to https://
   ```

## Troubleshooting

### Certificate validation stuck
- Check DNS records are correct
- Wait up to 30 minutes for propagation
- Verify you're using the correct DNS provider

### Site not accessible via HTTPS
- Verify listener is configured on port 443
- Check security group allows inbound traffic on port 443
- Ensure certificate is in same region as EB environment

### Redirect not working
- Deploy changes: `eb deploy`
- Check `.ebextensions/https-redirect.config` is present
- View logs: `eb logs`

## Security Best Practices

1. **Force HTTPS only** - The redirect configuration handles this
2. **Use strong SSL policy** - ELBSecurityPolicy-2016-08 or newer
3. **Keep certificate updated** - ACM certificates auto-renew
4. **Enable HSTS** - Already configured in https-redirect.config

## Cost

- **ACM Certificate**: FREE
- **HTTPS traffic**: Same as HTTP (no additional cost)
- **Load Balancer**: Already included in EB environment cost

## Next Steps

After HTTPS is working:
1. Update any hardcoded HTTP URLs in your app to HTTPS
2. Update CORS settings if needed
3. Consider enabling additional security headers
4. Test thoroughly on mobile devices
