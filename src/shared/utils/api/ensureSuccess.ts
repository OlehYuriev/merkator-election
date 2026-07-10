export const ensureSuccess = (response: Response) => {
  if (!response.ok) {
    throw new Error(
      `Failed to update feature field. Status: ${response.status}`,
    );
  }
};
