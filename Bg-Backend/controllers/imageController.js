import axios from 'axios';
import fs from 'fs';
import FormData from 'form-data';
import user from '../models/UserModel.js';

const removeBgImage = async (req, res) => {
    try {
        
        const { userId } = req.user

        const User = await user.findById(userId);
        if (!User) {
            return res.status(404).json({ success: false, message: "User not found." });
        }

        const imagePath = req.file.path;

        const imageFile = fs.createReadStream(imagePath);
        
        const formDate = new FormData();
        formDate.append('image_file', imageFile);

        const{data} = await axios.post('https://clipdrop-api.co/remove-background/v1', formDate, {
            headers: {
                'x-api-key': process.env.REMOVE_BG_API_KEY,
            },
            responseType: 'arraybuffer'
        });
        
        const base64Image = Buffer.from(data, 'binary').toString('base64');
        const resultImage = `data:${req.file.mimetype};base64,${base64Image}`

        res.status(200).json({ success: true, image: resultImage, message: "Image background removed successfully!!" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "An error occurred while processing the image." }); 
    }
}

export { removeBgImage };