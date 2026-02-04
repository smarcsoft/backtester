# AWS Elastic Beanstalk Deployment Guide

## Prerequisites

1. **AWS Account**: You need an active AWS account
2. **AWS CLI**: Install and configure AWS CLI
3. **EB CLI**: Install Elastic Beanstalk CLI

### Install AWS CLI and EB CLI

```bash
# Install AWS CLI (macOS)
brew install awscli

# Configure AWS CLI with your credentials
aws configure

# Install EB CLI
# If using virtualenv (recommended):
pip install awsebcli --upgrade

# If using system Python:
# pip install awsebcli --upgrade --user
```

## Deployment Steps

### 1. Initialize Elastic Beanstalk Application

From your project root directory:

```bash
# Initialize EB application
eb init

# Follow the prompts:
# - Select your region (e.g., us-east-1)
# - Create a new application: backtester
# - Select Node.js platform
# - Select latest Node.js version
# - Choose SSH setup (recommended: yes)
```

### 2. Create Environment and Deploy

**IMPORTANT**: You must create an environment before you can open or deploy to it.

```bash
# Create environment and deploy (takes 10-15 minutes for first deployment)
eb create backtester-env

# This will:
# - Create the environment
# - Upload your application
# - Install dependencies (via postinstall script)
# - Build the React frontend
# - Start the server
```

**Note**: The creation process can take 10-15 minutes. You can monitor progress with:
```bash
# Check current environments
eb list

# Check environment status
eb status

# View logs during creation
eb logs --stream
```

### 3. Open Your Application

After the environment is successfully created, open it in your browser:

```bash
# Open the deployed application in your browser
eb open
```

This will automatically open your default browser to the application URL.

### 4. Monitor Deployment

```bash
# Check status
eb status

# View logs
eb logs

# Monitor health
eb health
```

## Post-Deployment

### Update Your Application

After making changes:

```bash
# Deploy updates
eb deploy

# This will:
# - Package your code
# - Upload to AWS
# - Rebuild and restart
```

### Environment Variables

To set environment variables:

```bash
eb setenv NODE_ENV=production JWT_SECRET=your-secret-key
```

### Scale Your Application

```bash
# Scale to multiple instances
eb scale 2

# Configure auto-scaling
eb config
```

## Important Notes

1. **Database**: The SQLite database will be recreated on each deployment. For production, consider using RDS (PostgreSQL/MySQL)

2. **First Time Users**: Users will need to register again after each deployment due to SQLite limitations

3. **Port**: The app is configured to run on port 8081 (EB default for Node.js)

4. **Build Time**: First deployment takes 10-15 minutes due to npm install and React build

## Troubleshooting

### Check Logs
```bash
eb logs --stream
```

### SSH into Instance
```bash
eb ssh
```

### Common Issues

**Build Failure**: Check that client dependencies are installing
```bash
eb ssh
cd /var/app/current
npm run build
```

**Database Issues**: SQLite file permissions
- EB uses /var/app/current directory
- Database is ephemeral and will reset on deployment

## Cost Estimates

- **t2.micro** (Free Tier eligible): Free for 12 months, then ~$8/month
- **t3.small**: ~$15/month
- Traffic costs: Minimal for low traffic

## Cleanup

To delete the environment and application:

```bash
# Terminate environment
eb terminate backtester-env

# Delete application (optional)
aws elasticbeanstalk delete-application --application-name backtester
```

## Production Recommendations

1. **Database**: Switch to RDS for persistent data
2. **Domain**: Add custom domain via Route 53
3. **SSL**: Enable HTTPS (free via AWS Certificate Manager)
   - See [HTTPS-SETUP.md](HTTPS-SETUP.md) for detailed instructions
   - HTTP to HTTPS redirect is pre-configured in `.ebextensions/https-redirect.config`
4. **Monitoring**: Set up CloudWatch alarms
5. **Backups**: Configure automated RDS backups

## Support

For AWS EB documentation: https://docs.aws.amazon.com/elasticbeanstalk/
