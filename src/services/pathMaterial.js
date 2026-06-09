import apis from "./index";

// Get path material (chapters) for a subject
export const getPathMaterial = async (paramsData) => {
  try {
    const response = await apis.get("/path_material", {
      params: paramsData,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching path material:", error);
    throw error;
  }
};

// Create path material
export const createPathMaterial = async (pathMaterial) => {
  try {
    const response = await apis.get("/path_material", pathMaterial);
    return response.data;
  } catch (error) {
    console.error("Error creating path material:", error);
    throw error;
  }
};

// Update path material
export const updatePathMaterial = async (pathMaterial) => {
  try {
    const response = await apis.put("/path_material", pathMaterial);
    return response.data;
  } catch (error) {
    console.error("Error updating path material:", error);
    throw error;
  }
};

// Delete path material
export const deletePathMaterial = async (data) => {
  try {
    const response = await apis.delete("/path_material", { data });
    return response.data;
  } catch (error) {
    console.error("Error deleting path material:", error);
    throw error;
  }
};
