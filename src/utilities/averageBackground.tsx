  
  export async function getAverageRGB(src: string) : Promise<string> {
  return new Promise(function (resolve, reject) {
  var blockSize = 5;
  var defaultRGB = {r:0,g:0,b:0};

  const img = new Image();

      img.src = src;
      img.onload =  () => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        
        var data;
        var i = -4;
        var length;
        var rgb = {r:0,g:0,b:0};
        var count = 0;
        
        if (!context) {
          return resolve('rgb(' + defaultRGB.r + ',' + defaultRGB.g + ',' + defaultRGB.b + ')');
        }
        
        const height = canvas.height = img.naturalHeight || img.offsetHeight || img.height;
        const width = canvas.width = img.naturalWidth || img.offsetWidth || img.width;
        
        context.drawImage(img, 0, 0);

        try {
            data = context.getImageData(0, 0, width, height);
        } catch(e) {
          return resolve('rgb(' + defaultRGB.r + ',' + defaultRGB.g + ',' + defaultRGB.b + ')');
        }
        
        length = data.data.length;
        
        while ( (i += blockSize * 4) < length ) {
            ++count;
            rgb.r += data.data[i];
            rgb.g += data.data[i+1];
            rgb.b += data.data[i+2];
        }
        
        rgb.r = ~~(rgb.r/count);
        rgb.g = ~~(rgb.g/count);
        rgb.b = ~~(rgb.b/count);

        return resolve('rgb(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ')');
      };
      img.onerror = () => {
        return resolve('rgb(' + defaultRGB.r + ',' + defaultRGB.g + ',' + defaultRGB.b + ')');
      };
    });
}
