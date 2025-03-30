#!/bin/bash

# Function for git push
status() {
    ssh ecom <<EOF
        source ~/.nvm/nvm.sh
        npx pm2 status
EOF

    echo "✅ Changes pushed successfully!"
}

status 