# Containers

Pull, build and run Linux containers, each in its own lightweight virtual machine.

@Metadata {
    @TechnologyRoot
    @PageColor(gray)
}

## Overview

Containers brings everything you need to work with Linux containers in one place. It pulls images from a registry, builds them from a Dockerfile or loads them from a tar archive, and runs containers from them. You manage everything from a single dashboard, or from the menu bar.

@Image(source: "dashboard-on-desktop", alt: "A screenshot of a MacBook Pro running Containers, with the dashboard listing three containers with their state, image, IP address and uptime.", deviceFrame: "macbook-pro")

Each container runs in its own lightweight virtual machine, started directly by the app with Apple's Containerization package. There's no daemon, helper process or command-line tool to install.

Containers is free and open source. Its code is on [GitHub](https://github.com/try-containers/Containers), where you can report issues and contribute to both the app and this documentation.

## Topics

### Essentials

- <doc:GettingStarted>
- <doc:ExploringTheDashboard>
- <doc:ViewingDetails>

### Images and containers

- <doc:WorkingWithImages>
- <doc:WorkingWithContainers>

### Storage

- <doc:ManagingVolumes>
- <doc:ChoosingWhereContainersStoresData>

### Networking

- <doc:ManagingNetworks>
- <doc:ReachingHostServicesWithDNSDomains>

### Troubleshooting

- <doc:ReviewingReports>

### Articles

- <doc:UnderstandingHowContainersWorks>
