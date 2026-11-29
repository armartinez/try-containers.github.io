# Managing networks

Review the network your containers join, and how they reach the internet.

## Overview

Each container joins a virtual network, where it gets its own IP address. Containers sets up a network named `default` for you, and every container joins it. The `default` network uses NAT, so its containers reach the internet through your Mac.

Networks are kept in the storage folder.

### Review your network

Choose Containers > Settings, then click Network. Networks shows the `default` network with its subnet, and an icon that shows its containers reach the internet.

The container system needs to be running to show its networks.

### Custom networks

Containers doesn't currently support custom networks, so you can't create or delete networks. Custom networks need a special permission from Apple for apps on the Mac App Store, which Containers doesn't have yet. We're working on getting it in a future update.

## See Also

- <doc:ReachingHostServicesWithDNSDomains>
- <doc:RunningAContainer>
