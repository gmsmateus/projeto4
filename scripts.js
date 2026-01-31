document.addEventListener('DOMContentLoaded', ()=>{
    const artistsData =[
        { name: 'King Von', image:'./assets/von.jpeg'},
        { name: 'Travis Scott', image:'./assets/travis.jpeg'},
        { name: 'Young Thug', image:'./assets/thug.jpeg'},
        { name: 'Tory Lanez', image:'./assets/lanez.jpeg'},
        { name: 'Future', image:'./assets/future.jpeg'},
        { name: 'Lil Baby', image:'./assets/baby.jpeg'}
    ];
    
    const albumsData =[
        { name:"Welcome To the O'Block", artist: 'King Von', image:'./assets/von-album.jpeg'},
        { name:'AstroWorld', artist:'Travis Scott', image:'./assets/travis-album1.jpeg'},
        { name: 'Slime Season 3', artist: 'Young Thug', image:'./assets/thug-album.jpeg'},
        { name:'I Told You', artist: 'Tory Lanez', image:'./assets/lanez-album.jpeg'},
        { name: 'The Wizrd', artist: 'Future', image:'./assets/future-album.jpeg'},
        { name:'Drip Harder',artist: 'Lil Baby', image:'./assets/baby-album1.jpeg'},
    ];

    const artistGrid = document.querySelector('.artist-grid')
    const albumsGrid = document.querySelector('.albums-grid')

    artistsData.forEach(artist =>{
        const artistCard = document.createElement('div')
        artistCard.classList.add('artist-card')

        artistCard.innerHTML = `
            <img src="${artist.image}" alt="imagem do ${artist.name}">
            <h3>${artist.name}</h3> 
            <p>Artista</p>
         `

            
        artistGrid.appendChild(artistCard)
    })

    albumsData.forEach(album => {
        const albumCard = document.createElement('div')
        albumCard.classList.add('album-card')
    
        albumCard.innerHTML = `
            <img src="${album.image}" alt="imagem do álbum ${album.name}">
            <h3>${album.name}</h3>
            <p>${album.artist}</p>
        `
    
        albumsGrid.appendChild(albumCard)
    })
    
})

