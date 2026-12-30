import { getIpv4AddressFromCidr, getPrefixLengthFromCidr, cidrToSubnetMask } from "./cidr-and-subnet-mask-converter.js";

/*
Find:
    - Subnet Mask DONE
    - Network address DONE
    - Broadcast address
    - First usable IP address
    - Last usable IP address
    - Total IP addresses
    - Number of usable hosts
*/

export function calculateNetworkAddress(ipv4Address, subnetMask) {
    // Create octet lists from IPv4 address and subnet mask
    let ipv4AddressOctets = ipv4Address.split(".");
    let subnetMaskOctets = subnetMask.split(".");

    // Calculate network address by performing bitwise AND on each octet
    let networkAddressOctets = [];
    ipv4AddressOctets.forEach((e, i, a) => {
        networkAddressOctets.push(e&&subnetMaskOctets[i]);
    });

    // Merge and return complete network address
    return networkAddressOctets.join(".");
}

export function calculateBroadcastAddress() {
    
}

export function calculateSubnet(cidr) {
    // Separate IPv4 address and prefix length
    const ipv4Address = getIpv4AddressFromCidr(cidr);
    const prefixLength = getPrefixLengthFromCidr(cidr);

    // Calculate subnet mask 
    const subnetMask = cidrToSubnetMask(cidr);

    // Calculate network address
    const networkAddress = calculateNetworkAddress(ipv4Address, subnetMask);

    // Calculate broadcast address


    // Compile and return calculated information 
    const output = {
        subnetMask,

    }
    return output;
}