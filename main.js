let folders = document.querySelector('.folders');

// fetch Songs and return songsLinks Array
async function fetchSongs(folderName) {
  let response = await fetch(`http://127.0.0.1:5500/${folderName}/`);
  let data = await response.text();
  let tempDiv = document.createElement("div");
  tempDiv.innerHTML = data;
  let songs = tempDiv.getElementsByTagName("a");

  let songData = [];
  for (const s of songs) {
    if (s.href.endsWith("m4a")) {
      // s.title.slice(0,-4)
      songData.push([s.href, s.title.slice(0, -4)]);
    }
  }
  return [songData, folderName];
}

// create and display folders on screen
async function creatFolders(fName, fLength, fData) {
  let folder = document.createElement('div');
  folder.className = 'folder';

  folder.innerHTML = `
    <i class="fa fa-folder" aria-hidden="true" style="margin-right: 10px;"></i>
    <div id="folderInfo">
      <div class="fName">${fName}</div>
      <div class="fItems">${fLength} Songs</div>
    </div>`;

  folders.append(folder)

  folder.addEventListener('click',()=> {
    folder.firstElementChild.className = 'fa fa-folder-open'
    folder.firstElementChild.style.color = 'plum'
    sFiles.innerHTML = ''
    displaySongs(fData)
  })
}

// Display Songs on Screen 
function displaySongs(songData) {
  for (let i = 0; i < songData.length; i++) {
    const element = songData[i];
    // console.log(element[0])
    let songDiv = document.createElement('div');
    songDiv.className = 'song';
    songDiv.innerHTML = `<div class="img"><i class="fa fa-play" aria-hidden="true"></i></div><hr><div id="sName">${element[1]}</div>`;
    sFiles.append(songDiv);

    songDiv.addEventListener('click', () => {
      audio.src = element[0];
      audio.play();
      csName.innerHTML = element[1];
      playPauseBtn.innerHTML = `<i class="fa fa-pause" aria-hidden="true" id="play-pause-btn"></i>`;
    });
  }
}

async function main() {
  // let s1 = await fetchSongs("Songs");
  let [s1, t1] = await fetchSongs("Hindi Songs");
  let [s2, t2] = await fetchSongs("Only Music");
  let allSongsTitle = 'Songs Here..'
  let allSongsData = s1.concat(s2);

  // Create Folder
  creatFolders(allSongsTitle, allSongsData.length, allSongsData)
  creatFolders(t1, s1.length, s1)
  creatFolders(t2, s2.length, s2)

  // Display Songs
  displaySongs(allSongsData)

}
main();