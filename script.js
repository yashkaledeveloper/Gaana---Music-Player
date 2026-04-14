async function main() {
  await setupFolders('Hindi Songs');
  // await setupFolders('Songs');
  await setupFolders('Only Music');

  // Add click functionality for each folder

  folders.children[0].addEventListener('click', () => {
    window.location.href = 'index.html'
  })

  for (let i = 1; i < folders.children.length; i++) {
    const folder = folders.children[i];
    folder.addEventListener('click', () => {
      console.log(folder.id);
      folderwiseSongs(folder.id);
    });
  }


  let songFiles = document.getElementById('sFiles');
  let totalSong = document.getElementById('totalSong')
  totalSong.innerHTML = `${songFiles.children.length} Songs`;
}

main();


let csName = document.getElementById('csName')
let sFiles = document.getElementById('sFiles')
let folders = document.querySelector('.folders');
let totalSong = document.getElementById('totalSong')

// Function to create folders
function creaFolders(folderName, songCount) {
  let folder = document.createElement('div');
  folder.className = 'folder';
  folder.id = folderName;

  folder.innerHTML = `
    <i class="fa fa-folder" aria-hidden="true" style="margin-right: 10px;"></i>
    <div id="folderInfo">
      <div class="fName">${folderName}</div>
      <div class="fItems">${songCount} Songs</div>
    </div>`;

  folders.append(folder)
}

// Function to display songs
function displaySongs(songTitle, songSource) {
  let songDiv = document.createElement('div');
  songDiv.className = 'song';

  songDiv.innerHTML = `
  <div class="img"><i class="fa fa-play" aria-hidden="true"></i></div>
  <hr>
  <div id="sName">${songTitle}</div>`;

  sFiles.append(songDiv);


  songDiv.addEventListener('click', () => {
    audio.src = songSource;
    audio.play();
    csName.innerHTML = songTitle;
    playPauseBtn.innerHTML = `<i class="fa fa-pause" aria-hidden="true" id="play-pause-btn"></i>`;
  });


}

async function fetchSongs(folderName) {
  let response = await fetch(`http://127.0.0.1:5500/${folderName}/`);
  let data = await response.text();

  let tempDiv = document.createElement("div");
  tempDiv.innerHTML = data;
  let songLinks = tempDiv.getElementsByTagName("a");


  // Add each song to the list
  for (const link of songLinks) {
    if (link.title.endsWith('.m4a')) {
      let songTitle = link.title.slice(0, -4);
      let songSource = link.href;
      displaySongs(songTitle, songSource);
    }
  }

  return songLinks.length - 3;
}


async function setupFolders(folderName) {
  let songCount = await fetchSongs(folderName);

  creaFolders(folderName, songCount);
}

function folderwiseSongs(folderName) {
  sFiles.innerHTML = '';

  fetchSongs(folderName).then(() => {
    totalSong.innerHTML = `${sFiles.children.length} Songs`;
  });

}
