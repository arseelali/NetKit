export const generalCommands = {
    echo(args) {
        return args.join(" ");
    },

    clear() {
        output.replaceChildren();
    },

    
    help(_, { version }) {
        return `NetKit ${version} - Network Utility Toolkit

USAGE
    <command> [arguments]

GENERAL COMMANDS
    help     Shows this help menu
    clear    Clear terminal output
    echo     Print text to terminal

NETWORK COMMANDS
    cidr-to-subnet-mask    Convert CIDR to subnet mask
    subnet-mask-to-cidr    Convert subnet mask to CIDR

EXAMPLES
    cidrToSubnetMask 10.0.0.1/24
    echo Hello, World!

    Check us out on <a href="https://github.com/arseelali/NetKit/" target="_blank">GitHub</a> | &copy; 2027 - Arseel Ali & Contributors | MIT License 
    `;
    },
}
