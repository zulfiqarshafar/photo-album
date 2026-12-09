import { GoTrashcan } from "react-icons/go";
import { useRemovePhotoMutation } from "../store/apis/photosApi";

function PhotosListItem({ photo }) {
  const [removePhoto] = useRemovePhotoMutation();
  const handleRemovePhoto = () => {
    removePhoto(photo);
  };

  return (
    <div className="m-2 relative cursor-pinter">
      <img className="h-20 w-20" src={photo.url} alt={photo.title} />
      <div className="absolute inset-0 flex items-center justify-center hover:bg-gray-200 opacity-0 hover:opacity-80 transition-opacity">
        <GoTrashcan className="text-3xl" onClick={handleRemovePhoto} />
      </div>
    </div>
  );
}
export default PhotosListItem;
