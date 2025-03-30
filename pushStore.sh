scp -r ./frontEnd.zip ecom:/home/avatartech-backend/

echo "Deploying..."

    ssh ecom <<EOF
        mkdir -p /home/avatartech-backend/dist
        rm -rf /home/avatartech-backend/dist.bak
        mv /home/avatartech-backend/dist /home/avatartech-backend/dist.bak
        unzip -j  /home/avatartech-backend/frontEnd.zip -d /home/avatartech-backend/dist
        source ~/.nvm/nvm.sh
        npx pm2 restart all
        systemctl restart nginx
EOF
echo "Completed!"