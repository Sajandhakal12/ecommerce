#!/bin/bash

# Function for git push
git_push() {
    # Check if a commit message is provided
    if [ -z "$1" ]; then
        echo "❌ Error: Please provide a commit message."
        echo "Usage: ./gitpush.sh \"Your commit message\""
        exit 1
    fi

    # Git commands
    yarn prettier:fix
    git add .
    git commit -m "$1"
    git push origin $(git branch --show-current)
    ssh ecom <<EOF
        cd /home/avatartech-backend/
        git pull origin master
        source ~/.nvm/nvm.sh
        yarn install
        rm -rf mainSrc
        yarn tsc
        npx pm2 delete all
        npx pm2 start ecosystem.config.json
        systemctl restart nginx

EOF

    echo "✅ Changes pushed successfully!"
}

# Call the function with the first argument as the commit message
git_push "$1"