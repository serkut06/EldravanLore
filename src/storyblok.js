import { storyblokInit, apiPlugin } from "@storyblok/js";

const { storyblokApi } = storyblokInit({
    accessToken: "ULbXZlUYXTLrkCh3RAfFjgtt",
    use: [apiPlugin],
    components: {} // We'll register components here later if needed
});

export { storyblokApi };
