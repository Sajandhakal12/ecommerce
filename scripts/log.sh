#!/bin/bash

ssh ecom <<EOF
        cd /home/avatartech-backend/
        source ~/.nvm/nvm.sh
        npx pm2 logs --err --lines 100
EOF
