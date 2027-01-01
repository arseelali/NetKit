# 🛜 NetKit

**A free, open-source web app for planning and understanding IP networking.**

### 🌐 [Live Demo](https://arseelali.github.io/NetKit/)

![JavaScript](https://img.shields.io/badge/JavaScript-purple?logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-green?logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css)
![MIT License](https://img.shields.io/badge/MIT-black?logo=leanpub)
![Status: In Development](https://img.shields.io/badge/Status-In_Development-blue)

Static website written in plain HTML, CSS, and JavaScript. No additional frameworks nor build steps. Everything runs locally in your browser. 

## ⭐ Features

**IPv4 Address Converter**
- Decimal-to-binary conversion of IPv4 addresses
- Binary-to-decimal conversion of IPv4 addresses

**CIDR and Subnet Mask Converter**
- Convert CIDR prefixes to subnet masks.
- Convert subnet masks back to CIDR prefixes.
- Supports all prefix lengths from `/0` to `/32`.

**Subnet Calculator**
- Network addresses.
- Broadcast addresses.
- First and last usable IPv4 addresses.
- Total IPv4 addresses.
- Total usable host count.
- Edge case handling for `/31` point-to-point links, and `/32` host routes. 

**Modular Architecture**
- Each tools is organized into its own JavaScript module.
- Calculation functions are separated from the UI.
- Individual functions can be imported, reused, and tested independently. 
- New tools can be added without resturcturing the entire application.
- Existing tools are independently reusable.

## 🪄 Example

[TODO]

## 🚀 Try it yourself

Visit https://arseelali.github.com/NetKit/ for a live demo.

Since this project uses ES6 modules, you need to launch a web server to use the application locally. 

Depedencies:
- [Python 3.0 or newer](https://www.python.org/downloads/)

Once you have Python 3.x installed, open a command line of your choice, navigate to the project directory and run the code snippet that corresponds to your operating system and selected command line.

Windows (`C:\Windows\System32\cmd.exe`):
```cmd
python -m http.server 3000
```

macOS (`/Applications/Utilities/Terminal.app`):
```zsh
python3 -m http.server 3000
```

Linux (`/bin/bash`):
```bash
python -m http.server 3000
```

Then, open a browser of your choice and navigate to `http://localhost:3000` or `http://127.0.0.1:3000`. Both loopback to the same location: your local machine on port 3000.

## 📂 Directory Layout
As of `dfff4b6..d00ad97`.

```
NetKit/
├── docs/
│   └── index.html
├── tools/
│   ├── index.html
│   ├── cidr-and-subnet-mask-converter.js
│   ├── ipv4-address-converter.js
│   └── subnet-calculator.js
├── .gitignore
├── index.html
├── script.js
└── README.md
```

## 📝 Contributing

Contributions are always welcome! 

Simply fork and PR and I will take a look at it ASAP. 

## 📜 Documentation

[See documentation here](https://arseelali.github.com/docs/)

## ⚖️ License

This project is under the [MIT](LICENSE.md) license.

This means you can:
- Use this project for commercial use
- Freely distribute this project
- Freely modify this project
- Use this project privately 

This ALSO mean:
- The author and all contributors hold no liability
- This projects comes with no warranty