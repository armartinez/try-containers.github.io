# Running a container

Create a container from an image, configure it, and start it.

## Overview

A container is a running instance of an image. In Containers, each container runs in its own lightweight virtual machine, so it's isolated from your Mac and from other containers.

### Run a container from an image

1. In the Images section of the dashboard, select an image, then click Run in the toolbar. You can also click Run in the image's details window.
2. Configure the container in the General, Process and Management tabs. Every option is optional.
3. Click Run.

Containers creates the container and starts it. The dashboard switches to the Containers section, where the container's row shows its progress as it starts.

### Create a container without starting it

1. In the Containers section of the dashboard, click the Add button in the toolbar.
2. In the General tab, choose the image from the Image menu. To choose an image that isn't in the menu, choose Other.
3. Configure the rest of the container in the General, Process and Management tabs.
4. Click Create.

The container appears in the Containers section, stopped. Start it when you're ready.

![A screenshot of the sheet for running the nginx image, showing the General tab with the name web-app.](run-container)

### Configure the container

The options are grouped in three tabs, the same way the sheet shows them.

#### General

- term Image: The image the container runs. When you run a container from an image, it's the image you chose.
- term Name: The container's name. Leave it empty to have Containers generate a unique name. Names start with a letter or number, and can contain only letters, numbers, underscores, periods and hyphens.

#### Process

- term Entrypoint: Replaces the command the image runs when the container starts.
- term Stop signal: The signal sent to the container's process to stop it. The default is `SIGTERM`.
- term Environment Variables: A key and a value for each environment variable the container needs, such as `POSTGRES_PASSWORD`.

#### Management

- term Platform: If the image has variants for several platforms, the one to run. `amd64` containers run on Apple silicon using Rosetta.
- term Shared memory: The size of `/dev/shm`, such as `64M` or `1G`.
- term Remove the container after it stops: Deletes the container when it stops.
- term Mount the root filesystem as read-only: Prevents the container from changing the image's files.
- term Expose virtualization capabilities to the container: Lets the container run virtual machines of its own. Requires a Mac with an M3 chip or later.
- term Forward SSH agent socket to container: Shares your Mac's SSH agent with the container, so it can use your SSH keys.
- term Volumes: Attach a volume you created in the Volumes section, or an anonymous volume, so the container has data that outlasts it. For more information, see <doc:ManagingVolumes>.
- term Mounts: Share a folder on your Mac with the container. Choose the folder, then enter the absolute path where it appears in the container, such as `/data`. Select Temporary mount to create an empty in-memory folder instead.
- term Port Mappings: Reach a service in the container from your Mac. Enter the port on your Mac in Host, the port the service listens on in Container, and choose the protocol. For example, to open a web server that listens on port 80 at `http://localhost:8080`, map host port `8080` to container port `80`.
- term Capabilities: Linux capabilities to add to the container, such as `CAP_NET_ADMIN`.

### Start, stop and delete containers

In the Containers section, select one or more containers, then click Start, Stop or Delete in the toolbar. You can also do this from a container's details window.

Every container joins the `default` network. For more information, see <doc:ManagingNetworks>.

> Important: Deleting a container deletes any changes it made to its own filesystem. Data in mounts and named volumes is kept.

If you set a default DNS domain, you can reach the container by its name in that domain, such as `web-app.test`. For more information, see <doc:ReachingHostServicesWithDNSDomains>.

## See Also

- <doc:ReadingAContainersLogs>
- <doc:ManagingVolumes>
- <doc:ManagingNetworks>
