# Reaching containers and host services by name

Use DNS domains to reach your containers, and services running on your Mac, by name.

## Overview

A DNS domain lets you use names instead of IP addresses. In a domain such as `test`, your Mac and your containers can reach a container named `web` at `web.test`, and containers can reach a service on your Mac at a name such as `host.containers.internal:8000`.

macOS keeps DNS domains as resolver files, one per domain, in the `/etc/resolver` folder. While the container system is running, Containers answers for the names in these domains.

Containers doesn't currently support managing DNS domains. It shows the domains configured on your Mac, but doesn't create or change them.

### Review your DNS domains

1. Choose Containers > Settings, then click Network.
2. The first time, click Allow Access, then choose the `/etc/resolver` folder, so Containers can read the files in it.

DNS Domains lists the domains configured on your Mac.

![A screenshot of the Network pane of Containers settings, with the default network under Networks, and the test domain under DNS Domains.](settings-network)

### Choose a default domain

Containers names new containers in the default domain, so you can reach a container by its name in that domain.

1. Choose Containers > Settings, then click Network.
2. Under DNS Domains, select a domain, then click Use as Default.

To stop naming new containers in a domain, select the default domain, then click Don't Use as Default.

## See Also

- <doc:ManagingNetworks>
