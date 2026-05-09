import React, { useState, useEffect, useRef } from 'react';
import { Navigate } from 'react-router';
import api from '../../store/api';
import { store } from "../../store";
import AvatarEditor from 'react-avatar-editor'
import Toast from "../Utilities/Toast";
import { useDropzone } from 'react-dropzone';

const CompleteProfileForm = ({ onCompleteProfile }) => {
  const isMounted = useRef(true);
  const user = store.getState().login.user;
  const loggedInUsername = store.getState().login.user.username;
  const [name, setName] = useState(user.profile.name);
  const [bio, setBio] = useState(user.profile.bio);
  const [location, setLocation] = useState(user.profile.location);
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState(user.profile.avatar);
  const [image, setImage] = useState('');
  const [base64Image, setBase64Image] = useState('');
  const [startDate, setStartDate] = useState(new Date().getTime());
  const [saved, setSaved] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);
  const [error, setError] = useState(null);
  const userId = user.profile.id;
  const [files, setFiles] = useState([]);
  const avatarEditorImage = useRef();

  const handleChange = (setField) => (event) => {
    setField(event.target.value);
    setError(false);
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: 'image/jpg,image/jpeg,image/png',
    onDrop: acceptedFiles => {
      //setLoadingCover(true);
      setFiles(acceptedFiles.map(file => Object.assign(file, {
        preview: URL.createObjectURL(file)
      })));
      //const canvas = avatarEditorImage.current.getImage();
      //const canvasScaled = avatarEditorImage.current.getImageScaledToCanvas().toDataURL();
      // //console.log(canvasScaled)
      // //setImage(canvasScaled)
      //createFile(canvasScaled);
      // //console.log(avatar)
      //checkFileBase64(acceptedFiles[0])
      //checkFileBase64(canvasScaled);
    }
  });

  const createFile = async (canvasScaledImage)  => {
    let imageFileResponse = await fetch(canvasScaledImage, {});
    let imageFileData = await imageFileResponse.blob();
    //console.log(canvasScaledImage)
    //let imageFileExtension = canvasScaledImage.split('.').pop();
    let imageFileMetadata = {
      type: 'image/jpg',
    };
    let imageFile = new File([imageFileData], "avatar-" + userId, imageFileMetadata);
    checkFileBase64(imageFile)
    //console.log(imageFile)
    //console.log(image)
  }

  const checkFileBase64 = async (file) => {
    let promise = getBase64(file);
    //setBase64Cover(file)
    //console.log(await promise);
    //setBase64Cover(await promise)
    setImage(await promise)
    return await promise;
  }

  const getBase64 = async (file) => {
    return new Promise(function (resolve, reject) {
      let reader = new FileReader();
      reader.onload = function () {
        resolve(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  const remove = (file) => {
    const newFiles = [...files];
    newFiles.splice(file, 1);
    setFiles(newFiles);
  };

  const handleCompleteProfile = (event) => {
    event.preventDefault();

    setLoading(true);

    let date = new Date(startDate).toISOString();
    let form = new FormData();

    //form.append('userId', userId);
    form.append('name', name);
    form.append('bio', bio);
    form.append('location', location);

    if (avatarEditorImage.current) {
      const canvas = avatarEditorImage.current.getImage();
      const canvasScaled = avatarEditorImage.current.getImageScaledToCanvas().toDataURL();
      //const canvasScaled = avatarEditorImage.current.getImage().toDataURL();
      // //setImage(canvasScaled)
      form.append('avatar', canvasScaled);
      //console.log('has_photo')
    }
    form.append('date', date);

    onCompleteProfile(form).then(results => {
        setTimeout(
          function() {
            if (isMounted.current) {
              setLoading(false);
              setSaved(true);
            }
          },
          800
        );
      })
      .catch(err =>{
        if (isMounted.current) {
          console.log(err)
          setLoading(false);
          setError(["Sorry, something went wrong...", Math.round(+new Date()/1000)])
        }
      });

      // setTimeout(
      //   function() {
      //     if (isMounted.current) {
      //       setSaved(false);
      //     }
      //   },
      //   2800
      // );

  }

  const avatarPhoto = files.map(file => (
    <div className="input-avatar" key={file.name}> {/*  style={{backgroundImage: "url(" + file.preview + ")"}} */}
      <a className="remove-photo" onClick={() => remove(file)}>
        <svg width="16px" height="16px" viewBox="0 0 16 16">
          <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4.5" y1="4.5" x2="11.5" y2="11.5" stroke="#FFFFFF" strokeWidth="1.25"></line>
            <line x1="4.5" y1="11.5" x2="11.5" y2="4.5" stroke="#FFFFFF" strokeWidth="1.25"></line>
          </g>
        </svg>
      </a>
      <AvatarEditor
        className="avatar-editor"
        ref={avatarEditorImage}
        image={file.preview}
        width={256}
        height={256}
        border={0}
        color={[247, 247, 248, 0]}
        scale={1}
        rotate={0}
        borderRadius={64}
      />
    </div>
  ));

  useEffect(() => () => {
    files.forEach(file => URL.revokeObjectURL(file.preview));
    return () => {
      isMounted.current = false;
    };
  }, [files]);

  return (
    <form onSubmit={handleCompleteProfile}>
      {saved && isMounted.current &&
        <Navigate to={`/`} />
      }
      <div className="modal-body">

        {avatarPhoto != "" ?
          <div>
            {avatarPhoto}
          </div>
          :
          <div className="container">
            <div {...getRootProps({className: 'dropzone-avatar'})}>
              <img src={avatar} width={128} height={128} style={{borderRadius:'64px'}} />
              <input {...getInputProps()} hidden />
            </div>
          </div>
        }

        <div className="helper-text">
          <div className="errors">
            {error ?
              error
              :
              null
            }
          </div>
        </div>

        <br />

      </div>
      <div className="modal-buttons">
        {loading ?
          <button className="btn btn-medium btn-full btn-blue" type="submit">
            <div className="btn-loading">Loading...</div>
          </button>
        :
          <button className="btn btn-medium btn-full btn-blue" type="submit">
            Save
          </button>
        }
      </div>
    </form>
  );
}

export default CompleteProfileForm;
