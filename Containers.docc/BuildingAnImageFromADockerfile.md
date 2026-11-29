# Building an image from a Dockerfile

Create your own image from a Dockerfile and the files it uses.

## Overview

A Dockerfile is a text file that lists the steps to build an image, such as which image to start from, which files to copy in and which commands to run. Containers builds images with BuildKit, which runs in a builder container that Containers manages for you.

### Build an image

1. In the Images section of the dashboard, click the Add button in the toolbar.
2. Select Build from Dockerfile, then click Next.
3. Choose the Dockerfile to build.
4. Choose the build directory. This is the folder that the Dockerfile's `COPY` and `ADD` instructions read files from. It's usually the folder that contains the Dockerfile.
5. In Image name, enter a name for the image, such as `my-app` or `my-app:dev`.
6. Optionally, enter a target stage to stop at a named stage of a multi-stage Dockerfile, such as `production`.
7. Optionally, choose the platform to build for.
8. Click Create.

The new image appears in the Images section, and its row shows the progress of each build step.

![A screenshot of the options for building an image, showing the Dockerfile, the build directory, the image name my-app, the platform, and the target stage production.](build-image)

### Fix a failed build

If the build fails, Containers shows what went wrong. Click Show Details to see the full output of the build, then fix your Dockerfile and build again.

Containers also records a report for every failed build. For more information, see <doc:ReviewingReports>.

## See Also

- <doc:PullingAnImage>
- <doc:LoadingAndSavingImages>
