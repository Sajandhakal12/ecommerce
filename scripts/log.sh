#!/bin/bash

ssh root@157.180.36.77 <<EOF
        cd /home/avatartech-backend/
        source ~/.nvm/nvm.sh
        npx pm2 logs
EOF
