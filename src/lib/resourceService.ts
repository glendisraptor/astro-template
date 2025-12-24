import resources from "../data/resources.json";

export async function getResources() {
    return resources;
}

export async function addResource(resource) {
    // Later → INSERT INTO database
    console.log("Saving resource:", resource);
}
