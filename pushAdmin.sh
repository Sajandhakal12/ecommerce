scp -r ./adminEnd.zip ecom:/home/avatartech-backend/

echo "Deploying..."

    ssh ecom <<EOF
        mkdir -p /home/avatartech-backend/admin
        rm -rf /home/avatartech-backend/admin.bak
        mv /home/avatartech-backend/admin /home/avatartech-backend/admin.bak
        unzip /home/avatartech-backend/adminEnd.zip -d /home/avatartech-backend/admin
        source ~/.nvm/nvm.sh
        npx pm2 restart all
        systemctl restart nginx
EOF
echo "Completed!"