export const generalCommands = {
    echo(args) {
        return args.join(" ");
    },

    clear(_, { output }) {
        output.replaceChildren();
    },

    
    help(_, { version }) {
        return `NetKit ${version} - Network Utility Toolkit

USAGE
    <command> [arguments]

GENERAL COMMANDS
    help     Show this help menu
    clear    Clear terminal output
    echo     Print text to terminal

NETWORK COMMANDS
    cidr-to-subnet-mask    Convert CIDR to subnet mask
    subnet-mask-to-cidr    Convert subnet mask to CIDR
    ipv4-to-binary         Convert IPv4 address to binary
    binary-to-ipv4         Convert binary to IPv4 address
    calculate-subnet       Calculate subnet information from CIDR block

EXAMPLES
    cidr-to-subnet-mask 10.0.0.1/24
    echo Hello, World!

Check us out on GitHub: https://github.com/arseelali/NetKit/
© 2027 Arseel Ali & Contributors | MIT License 
    `;
    },
}
