import api from "./axios";

export const uploadImageForCaption = async (file: File) => {
	const formData = new FormData();
	formData.append("imageFile", file);

	const res = await api.post("/image", formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

	return res.data;
};
