import { cidrToSubnetMask, subnetMaskToCidr } from "../utils/cidr-and-subnet-mask-converter.js"

export const networkCommands = {
    async "cidr-to-subnet-mask"(args, { ask }) {
        if (args.includes("--help") || args.includes ("-h")) {
            return `NAME
    cidr-to-subnet-mask    Convert CIDR to subnet mask

USAGE
    cidr-to-subnet-mask [cidr]

ARGUMENTS
    cidr    Valid CIDR address with prefix length.
            If omitted, the user will be prompted.

OPTIONS
    -h, --help    Displays this help message

EXAMPLES
    cidr-to-subnet-mask 10.0.0.1/24
    cidr-to-subnet-mask 192.168.0.10/16

SEE ALSO
    subnet-mask-to-cidr    Convert subnet mask to CIDR
`
        }

        const cidr = args[0] ?? await ask("Enter valid CIDR:");
        return cidrToSubnetMask(cidr);
    },

    async "subnet-mask-to-cidr"(args, { ask }) {
        if (args.includes("--help") || args.includes("-h")) {
            return `NAME
    subnet-mask-to-cidr    Convert subnet mask to CIDR
USAGE
    subnet-mask-to-cidr [mask] [ip]

ARGUMENTS
    subnet-mask    Valid IPv4 subnet mask.
    ip             IPv4 address (default 10.0.0.1).
    
                   If any arguments are omitted, the user will be prompted.

OPTIONS
    -h, --help    Displays this help message

EXAMPLES
    subnet-mask-to-cidr 255.255.255.0 10.0.0.1
    subnet-mask-to-cidr 255.255.0.0 192.168.0.10

SEE ALSO
    cidr-to-subnet-mask
`
        }

        const subnetMask = args[0] ?? await ask("Enter valid subnet mask:");
        const ip = (args[1] ?? await ask("Enter IPv4 address to prepend to CIDR: (10.0.0.1)")) || "10.0.0.1";
        return subnetMaskToCidr(subnetMask, ip);
    },
}
