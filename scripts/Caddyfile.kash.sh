kash.sh {
    root * /var/www/kash.sh
    encode zstd gzip

    redir /hukum2 /hukum2/ permanent
    redir /stocks /stocks/ permanent
    redir /breaking-bats /breaking-bats/ permanent
    redir /analytics /analytics/ permanent
    redir /novaguard https://github.com/skrangan/novaguard-agent-sheriff 308
    redir /crypto https://github.com/skrangan/crypto-arbitrage-analysis 308
    redir /mortgage /mortgage/ 308
    handle_path /mortgage/* {
        root * /var/www/kash.sh/mortgage
        try_files {path} /index.html
        file_server
    }

    redir /timer /timer/ 308
    handle_path /timer/* {
        root * /var/www/kash.sh/timer
        try_files {path} /index.html
        file_server
    }

    handle /api/auth/* {
        reverse_proxy 127.0.0.1:5001
    }

    handle /api/v1/* {
        reverse_proxy 127.0.0.1:8001
    }

    handle /mcp* {
        reverse_proxy 127.0.0.1:8001
    }

    handle /api/analytics/* {
        reverse_proxy 127.0.0.1:5001
    }

    handle /api/outreach/* {
        reverse_proxy 127.0.0.1:5001
    }

    handle /api/leaderboard* {
        reverse_proxy 127.0.0.1:5001
    }

    handle /analytics/* {
        header X-Robots-Tag "noindex, nofollow"
        try_files {path} /analytics/index.html
        file_server
    }

    handle /llms.txt {
        header Content-Type "text/plain; charset=utf-8"
        file_server
    }

    handle /hukum2/api/* {
        uri strip_prefix /hukum2
        reverse_proxy 127.0.0.1:5001
    }

    handle /hukum2/* {
        try_files {path} /hukum2/index.html
        file_server
    }

    handle /breaking-bats/* {
        try_files {path} /breaking-bats/index.html
        file_server
    }

    handle_path /stocks/* {
        reverse_proxy 127.0.0.1:8001
    }

    handle {
        try_files {path} /index.html
        file_server
    }
}

www.kash.sh {
    redir https://kash.sh{uri} permanent
}
