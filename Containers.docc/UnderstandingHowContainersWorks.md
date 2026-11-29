# Understanding how Containers works

Learn how Containers runs each container in its own virtual machine, and what happens inside the app.

## Overview

A container packages an app and everything it needs to run into a single unit. The same container image runs the same way on any computer, which makes containers a common way to develop, test and deploy server software. The Open Container Initiative (OCI) defines the standard formats for images and the registries that store them, so images you pull or build with Containers work with other container tools, too.

Most container images are built for Linux, so a Mac needs a Linux virtual machine to run them. The typical approach is one shared virtual machine that hosts all your containers. Containers takes a different one: using Apple's open source [Containerization](https://github.com/apple/containerization) package, it starts a lightweight virtual machine for each container. This approach has these benefits:

- term Security: Each container is isolated the way a full virtual machine is, and the virtual machine includes only what's needed to run it.
- term Privacy: Only the folders and volumes you mount in a container are shared with its virtual machine, not everything any container might need.
- term Performance: A lightweight virtual machine uses less memory than a full one, and starts in about as long as a container in a shared virtual machine.

![A diagram of how Containers works. Inside the Containers app, the dashboard, windows and menu bar call the container system, which keeps its status and lifecycle. The container system is made up of the managers, one each for containers, images, volumes, networks and reports, which call its container, image, volume, network, kernel, DNS and report services, along with port forwarding and the builder. The container service and the builder start a virtual machine through the Virtualization framework for each container and for the builder container, each with a Linux kernel and vminitd. Outside the app, the container system pulls from image registries, and keeps its data in the storage folder.](architecture)

### The container system runs inside the app

Everything that manages your containers runs inside the Containers app. There's no daemon, launch agent or command-line tool to install, and nothing keeps running after you quit. The app works entirely within the App Sandbox: outside its own data, it only reads the folders you give it access to.

The part of the app that does the work is the container system. It starts when you open Containers, unless you turn that off in Settings. The rest of the app reaches it directly, to start and stop it, and through its managers, one for each kind of resource: containers, images, volumes, networks and reports.

The container system runs services that keep the state of what you manage:

- term Container service: Creates containers, starts and stops their virtual machines, and runs their processes.
- term Image service: Pulls images from registries, keeps their content, and unpacks them so containers can run from them.
- term Volume and network services: Keep your volumes, and the networks containers join.
- term Kernel service: Provides the Linux kernel that each virtual machine boots.
- term DNS service: Answers for the names of your containers, and of services on your Mac, in your DNS domains.
- term Report service: Records the reports of tasks that fail or finish with a warning.

Two more parts support them:

- term Port forwarding: Connects the ports a container publishes to ports on your Mac.
- term Builder: Builds images from a Dockerfile, using the builder container.

When you quit Containers, or stop the container system, every container that's running stops.
### Each container runs in a virtual machine

When you start a container, Containers uses the Virtualization framework to start a virtual machine for it. The virtual machine boots a Linux kernel, then `vminitd`, a small init system from the Containerization package that sets up the container's environment and runs its processes. The app talks to `vminitd` to start processes, read their output and stop them.

Containers downloads the Linux kernel and the init image that contains `vminitd` the first time it sets up the container system. Every container shares them.

Each container's root file system is a copy of its image's file system, so changes a container makes never affect the image or other containers. If an image is built for Intel-based Macs (`amd64`), Containers runs it with Rosetta on a Mac with Apple silicon.

### Images come from registries, builds and archives

Containers keeps a content store of the image layers it pulls, builds or loads, and shares layers between images that use them. Each time it adds an image, it also unpacks the image's layers into a file system that containers can start from.

To build an image, Containers runs BuildKit in a builder container: a container like any other, which Containers creates for you the first time you build. The app sends the Dockerfile and the files in the build directory to BuildKit over a virtual socket, and stores the image BuildKit produces in its content store.

### Containers connect through a virtual network

Each container gets its own IP address on a virtual network that the Virtualization framework provides. Containers runs every container on the `default` network, which uses NAT, so containers reach the internet through your Mac. Other networks need the `vmnet` framework, which a sandboxed app can't use, so Containers doesn't currently support them. For more information, see <doc:ManagingNetworks>.

To make a service in a container available on your Mac, publish its port when you create the container. Containers listens on that port on your Mac and forwards connections to the container, so published ports only work while Containers is open.

Containers also answers for names in the DNS domains configured on your Mac, so your Mac and your containers can reach containers, and services running on your Mac, by name. For more information, see <doc:ReachingHostServicesWithDNSDomains>.

### Your data stays in one folder

Containers keeps everything it manages in its storage folder: containers, images, volumes, networks, the Linux kernel, and build data. Each container has its own folder there, with its configuration, its file system and its logs: the output of its processes, and the boot log of its virtual machine. For more information, see <doc:ChoosingWhereContainersStoresData>.

When something fails, such as a pull, a build or a container that can't start, Containers also records a report you can review later. For more information, see <doc:ReviewingReports>.

### Containers uses macOS technologies

Containers and the Containerization package rely on these macOS technologies:

- The Virtualization framework, to run the virtual machines and their virtual devices.
- The App Sandbox and security-scoped bookmarks, to access only the folders you choose.
- Keychain services, for the credentials of private registries.
- The unified logging system, for the app's logs.

### Known limitations

**Memory isn't returned to macOS.** The Virtualization framework only partly supports returning memory from a virtual machine to macOS. A container's virtual machine uses only the memory its processes need, but memory they free inside the container isn't given back to your Mac. If you run many memory-intensive containers, restart them from time to time to reduce their memory use.

**Containers run only while the app is open.** Because the container system runs inside the app, quitting Containers stops every container. To keep containers running, keep Containers open.

## See Also

- <doc:GettingStarted>
- <doc:ExploringTheDashboard>
