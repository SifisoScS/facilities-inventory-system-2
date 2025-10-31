# Facilities Inventory System - Deployment Guide

## Overview

This guide provides step-by-step instructions for deploying the Facilities Inventory System to production on the Manus platform.

## Pre-Deployment Checklist

Before deploying to production, ensure:

- [ ] All features have been tested thoroughly
- [ ] Database schema is finalized and migrations are applied
- [ ] Environment variables are configured
- [ ] SSL/TLS certificates are in place
- [ ] Backup strategy is established
- [ ] Monitoring and logging are configured
- [ ] User documentation is complete
- [ ] Team is trained on the system

## Deployment Steps

### Step 1: Create a Production Checkpoint

1. Navigate to the Management UI
2. Ensure all code changes are saved
3. Click "Save Checkpoint" to create a production snapshot
4. Note the checkpoint version ID (e.g., `0c226328`)

### Step 2: Configure Environment Variables

Set the following environment variables in the Management UI Settings → Secrets:

```
DATABASE_URL=mysql://user:password@db-host:3306/facilities_inventory
JWT_SECRET=your-secure-random-secret-key
VITE_APP_ID=your-manus-oauth-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im
VITE_APP_TITLE=Facilities Inventory System
VITE_APP_LOGO=https://your-domain.com/logo.png
```

### Step 3: Database Setup

1. **Create Production Database:**
   ```sql
   CREATE DATABASE facilities_inventory;
   CREATE USER 'facilities_user'@'localhost' IDENTIFIED BY 'strong_password';
   GRANT ALL PRIVILEGES ON facilities_inventory.* TO 'facilities_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

2. **Run Migrations:**
   ```bash
   pnpm db:push
   ```

3. **Verify Schema:**
   ```sql
   USE facilities_inventory;
   SHOW TABLES;
   ```

### Step 4: Deploy to Manus Platform

1. **Via Management UI:**
   - Click the "Publish" button in the header (top-right)
   - Select the checkpoint version to deploy
   - Review deployment settings
   - Click "Deploy to Production"

2. **Via CLI (if available):**
   ```bash
   manus deploy --version 0c226328 --environment production
   ```

### Step 5: Verify Deployment

1. **Access the Application:**
   - Navigate to your production URL
   - Verify the application loads correctly
   - Test login functionality

2. **Check Health Status:**
   - Monitor application logs
   - Verify database connectivity
   - Check API response times

3. **Run Smoke Tests:**
   - Create a test asset
   - Create a test material
   - Perform a test checkout/checkin
   - Verify all operations work

### Step 6: Configure Domain

1. **Update Domain Settings:**
   - Go to Management UI → Settings → Domains
   - Bind custom domain if desired
   - Configure DNS records

2. **Enable HTTPS:**
   - Verify SSL certificate is installed
   - Test HTTPS connectivity
   - Redirect HTTP to HTTPS

### Step 7: Set Up Monitoring

1. **Enable Application Monitoring:**
   - Configure error tracking (e.g., Sentry)
   - Set up performance monitoring
   - Configure uptime monitoring

2. **Configure Alerts:**
   - Set up email alerts for errors
   - Configure database backup alerts
   - Set up performance degradation alerts

### Step 8: Backup Strategy

1. **Database Backups:**
   ```bash
   # Daily backup script
   mysqldump -u facilities_user -p facilities_inventory > backup_$(date +%Y%m%d).sql
   ```

2. **Backup Storage:**
   - Store backups in secure location
   - Test backup restoration regularly
   - Keep at least 30 days of backups

3. **Disaster Recovery Plan:**
   - Document recovery procedures
   - Test recovery process monthly
   - Maintain runbook for emergency procedures

## Post-Deployment

### User Onboarding

1. **Create Admin Accounts:**
   - Create initial admin user in database
   - Send login credentials securely

2. **User Training:**
   - Conduct training sessions
   - Provide user documentation
   - Establish support process

3. **Data Migration (if applicable):**
   - Import existing asset data
   - Import existing material data
   - Verify data integrity

### Monitoring & Maintenance

1. **Daily Checks:**
   - Review error logs
   - Check database performance
   - Monitor disk space

2. **Weekly Checks:**
   - Review user activity
   - Check backup completion
   - Review performance metrics

3. **Monthly Checks:**
   - Security audit
   - Database optimization
   - Capacity planning review

## Scaling Considerations

### Vertical Scaling
- Increase server resources (CPU, RAM)
- Upgrade database instance
- Increase connection pool size

### Horizontal Scaling
- Deploy multiple application instances
- Use load balancer
- Configure database replication

### Database Optimization
- Add indexes on frequently queried columns
- Archive old transaction records
- Optimize query performance

## Security Hardening

### Application Security
- [ ] Enable HTTPS/TLS
- [ ] Configure CORS properly
- [ ] Implement rate limiting
- [ ] Add security headers
- [ ] Enable CSRF protection

### Database Security
- [ ] Use strong passwords
- [ ] Enable encryption at rest
- [ ] Enable encryption in transit
- [ ] Restrict database access
- [ ] Enable audit logging

### Infrastructure Security
- [ ] Configure firewall rules
- [ ] Enable DDoS protection
- [ ] Configure WAF (Web Application Firewall)
- [ ] Regular security patches
- [ ] Penetration testing

## Rollback Procedure

If issues occur after deployment:

1. **Identify the Issue:**
   - Check error logs
   - Review recent changes
   - Assess impact

2. **Rollback Steps:**
   - Go to Management UI → Dashboard
   - Find the previous stable checkpoint
   - Click "Rollback" button
   - Confirm rollback

3. **Verify Rollback:**
   - Test application functionality
   - Verify database integrity
   - Check user access

4. **Investigate Issue:**
   - Review deployment logs
   - Identify root cause
   - Plan fix

## Performance Optimization

### Frontend Optimization
- [ ] Enable gzip compression
- [ ] Minify CSS/JavaScript
- [ ] Optimize images
- [ ] Use CDN for static assets
- [ ] Implement lazy loading

### Backend Optimization
- [ ] Cache frequently accessed data
- [ ] Optimize database queries
- [ ] Use connection pooling
- [ ] Implement pagination
- [ ] Monitor query performance

### Database Optimization
- [ ] Create appropriate indexes
- [ ] Analyze query execution plans
- [ ] Archive old data
- [ ] Optimize table structure
- [ ] Regular maintenance

## Troubleshooting

### Application Won't Start
1. Check environment variables
2. Verify database connection
3. Review application logs
4. Check Node.js version compatibility

### Database Connection Issues
1. Verify DATABASE_URL is correct
2. Check database server is running
3. Verify credentials
4. Check firewall rules
5. Test connection manually

### Performance Issues
1. Check database query performance
2. Review application logs for errors
3. Monitor server resources
4. Check for memory leaks
5. Optimize slow queries

### Authentication Issues
1. Verify OAuth credentials
2. Check session configuration
3. Clear browser cookies
4. Verify SSL certificate
5. Check OAuth server status

## Support & Escalation

### Support Channels
- Email: support@manus.im
- Documentation: https://docs.manus.im
- Community: https://community.manus.im

### Escalation Path
1. Check documentation
2. Review logs and error messages
3. Contact Manus support
4. Provide reproduction steps
5. Escalate if needed

## Maintenance Windows

### Scheduled Maintenance
- Plan maintenance during low-usage periods
- Notify users in advance
- Prepare rollback plan
- Document all changes

### Emergency Maintenance
- Assess severity
- Implement fix
- Test thoroughly
- Deploy to production
- Monitor closely

## Version Control & Updates

### Tracking Changes
- Use git for version control
- Tag releases with version numbers
- Maintain changelog
- Document breaking changes

### Update Strategy
- Test updates in staging first
- Plan update window
- Have rollback plan
- Monitor after update

## Compliance & Auditing

### Data Protection
- [ ] GDPR compliance
- [ ] Data encryption
- [ ] Access controls
- [ ] Audit logging
- [ ] Data retention policies

### Compliance Verification
- [ ] Regular audits
- [ ] Security assessments
- [ ] Compliance reports
- [ ] Documentation

## Success Metrics

Track these metrics post-deployment:

| Metric | Target | Current |
|--------|--------|---------|
| Uptime | 99.9% | - |
| Response Time | <500ms | - |
| Error Rate | <0.1% | - |
| User Adoption | >80% | - |
| Support Tickets | <5/week | - |

---

## Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Code reviewed
- [ ] Documentation updated
- [ ] Backup created
- [ ] Rollback plan ready

### Deployment
- [ ] Checkpoint created
- [ ] Environment variables configured
- [ ] Database migrated
- [ ] Application deployed
- [ ] Health checks passing

### Post-Deployment
- [ ] Smoke tests passed
- [ ] Users notified
- [ ] Monitoring enabled
- [ ] Support team ready
- [ ] Documentation accessible

---

**Last Updated:** October 2025
**Version:** 1.0.0

For questions or issues, contact the Manus support team.
