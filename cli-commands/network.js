import { cidrToSubnetMask, subnetMaskToCidr } from "../utils/cidr-and-subnet-mask-converter.js"
import { binaryToIpv4, ipv4ToBinary } from "../utils/ipv4-address-converter.js";
import { calculateSubnet } from "../utils/subnet-calculator.js";

export const networkCommands = {
    async "cidr-to-subnet-mask"(args, { ask }) {
        if (args.includes("--help") || args.includes("-h")) {
            return `NAME
    cidr-to-subnet-mask    Convert CIDR to subnet mask

USAGE
    cidr-to-subnet-mask [cidr]

ARGUMENTS
    cidr    IPv4 CIDR address with prefix length.
            If omitted, the user will be prompted.

OPTIONS
    -h, --help    Display this help message

EXAMPLES
    cidr-to-subnet-mask 10.0.0.1/24
    cidr-to-subnet-mask 192.168.1.10/16

SEE ALSO
    subnet-mask-to-cidr    Convert subnet mask to CIDR
`
        }

        const cidr = args[0] ?? await ask("Enter IPv4 CIDR address:");
        return cidrToSubnetMask(cidr);
    },

    async "subnet-mask-to-cidr"(args, { ask }) {
        if (args.includes("--help") || args.includes("-h")) {
            return `NAME
    subnet-mask-to-cidr    Convert subnet mask to CIDR

USAGE
    subnet-mask-to-cidr [mask] [ip]

ARGUMENTS
    mask    IPv4 subnet mask.
    ip      IPv4 address (default 10.0.0.1).
    
            If any arguments are omitted, the user will be prompted.

OPTIONS
    -h, --help    Display this help message

EXAMPLES
    subnet-mask-to-cidr 255.255.255.0 10.0.0.1
    subnet-mask-to-cidr 255.255.0.0 192.168.1.10

SEE ALSO
    cidr-to-subnet-mask
`
        }

        const subnetMask = args[0] ?? await ask("Enter IPv4 subnet mask:");
        const ip = (args[1] ?? await ask("Enter IPv4 address [10.0.0.1]:")) || "10.0.0.1";
        return subnetMaskToCidr(subnetMask, ip);
    },

    async "ipv4-to-binary"(args, { ask }) {
        if (args.includes("--help") || args.includes("-h")) {
            return `NAME
    ipv4-to-binary    Convert IPv4 address to binary
    
USAGE
    ipv4-to-binary [ipv4]

ARGUMENTS
    ipv4    IPv4 address
            If omitted, the user will be prompted.

OPTIONS
    -h, --help    Display this help message

EXAMPLES
    ipv4-to-binary 10.0.0.1
    ipv4-to-binary 192.168.1.10

SEE ALSO
    binary-to-ipv4
`
        }

        const ipv4 = args[0] ?? await ask("Enter IPv4 address:");
        return ipv4ToBinary(ipv4);
    },

    async "binary-to-ipv4"(args, { ask }) {
        if (args.includes("--help") || args.includes("-h")) {
            return `NAME
    binary-to-ipv4   Convert binary to IPv4 address    

USAGE
    binary-to-ipv4 [binary]

ARGUMENTS
    binary    IPv4 address in binary
              If omitted, the user will be prompted.

OPTIONS
    -h, --help    Display this help message

EXAMPLES
    binary-to-ipv4 00001010.00000000.00000000.00000001
    binary-to-ipv4 11000000.10101000.00000001.00001010

SEE ALSO
    ipv4-to-binary
`
        }
        
        const binary = args[0] ?? await ask("Enter IPv4 address in binary:");
        return binaryToIpv4(binary);
    },

    async "calculate-subnet"(args, { ask }) {
        if (args.includes("--help") || args.includes("-h")) {
            return `NAME
    calculate-subnet    Calculate subnet information from CIDR block

USAGE
    calculate-subnet [cidr]

ARGUMENTS
    cidr    IPv4 CIDR block
            If omitted, the user will be prompted.

OPTIONS
    -h, --help    Display this help message

EXAMPLES
    calculate-subnet 10.0.0.1/24
    calculate-subnet 192.168.1.10/16

`
        }


        const cidr = args[0] ?? await ask("Enter IPv4 CIDR address:");
        const res = calculateSubnet(cidr);
        return `Subnet Calculation for ${cidr}
-----------------------------------------------------------------------------------------
    Subnet Mask                   ${res.subnetMask}
    Network Address               ${res.networkAddress}
    Broadcast Address             ${res.broadcastAddress ?? "N/A"}
    First Usable IPv4 Addresse    ${res.firstUsableIpv4Address}
    Last Usable IPv4 Addresses    ${res.lastUsableIpv4Address}
    Total IPv4 Addresses          ${res.totalIpv4Addresses}
    Total Usable Hosts            ${res.totalUsableHosts}
`
    }
}
