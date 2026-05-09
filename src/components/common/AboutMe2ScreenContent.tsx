import GridListTile from '@material-ui/core/GridListTile';
import GridList from '@material-ui/core/GridList';
import { DeviceContextConsumer, DeviceType } from '../../contexts/DeviceContext';
import { makeStyles, Theme, createStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    gridList: {
      width: 'auto',
      height: 'auto',
      maxWidth: '100%',
      maxHeight: '100%',
      overflowX: 'auto',
      scrollbarColor: `#636362 #010306`,
      display: 'flex',
      flexWrap: 'nowrap',
      transform: 'translateZ(0)',
      paddingTop: '10px',
      paddingBottom: '0px'
    },
    root: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        overflow: 'hidden',
        padding: '32px',
        paddingTop: '0px',
        maxHeight: '80%',
      },
      modal: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      scroolableContent: {
        width: '100%',
        maxHeight: '100%',
        overflowX: 'hidden',
        scrollbarColor: '#636362 #010306'
      },
      paper: {
        display: 'flex',
        flexWrap: 'wrap',
        overflow: 'hidden',
        color: 'white',
        backgroundColor: 'rgba(118, 11, 57, 1)',
        border: '2px solid #000',
        boxShadow: theme.shadows[5],
        padding: theme.spacing(2, 4, 3),
      },
  }),
);

const images2 = ['/am/2m.jpg','/am/1m.jpg','/am/3m.jpg','/am/certificate.jpg', '/am/certificate2.jpg','/am/certificate3.jpg','/am/certificate4.jpg'];

const content = `Nazywam się Elżbieta Dzierzęga. Jestem mamą dwóch małych Cudów świata. Zawodowo jestem nauczycielem matematyki, pedagogiem specjalnym i trenerem TUS. Nauczanie jest dla mnie pasją, sposobem na połączenie życia zawodowego i macierzyńskiego oraz okazją do spotykania młodych, cudownych ludzi.
Ukończyłam <a href='https://szkolaodwagi.pl/' target='_blank' style='color: white !important;'>Szkołę Odwagi Magdy Kluszczyk</a>. Było to dla mnie niesamowite przeżycie, uwalniające, pouczające, dające gigantyczną świadomość siebie, swoich emocji, pragnień i potrzeb. Praktykując odwagę poczułam chęć spełnienia tego, co od zawsze we mnie kiełkowało – pracy trenerskiej i szkoleniowej. Stąd wziął się pomysł na certyfikowanie Podróży Bohaterki. Ta właśnie podróż i udział w warsztacie Terapeutyczna Moc Fotografii skłoniły mnie do stworzenia własnych kart rozwojowych. 
Podczas własnej pracy rozwojowej oczarowała mnie metafora jako forma przekazu. Praca z fotografią stała się elementem życia codziennego. 
Chciałabym, żeby w mojej pracy trenerskiej towarzyszyły mi czułość, życie w prawdzie i nadzieja.`;


function AboutMeScreenContent2(){
    const classes = useStyles();
    const maxHeight = window.innerHeight * 0.9;
    const images = images2;
    const title = "O MNIE...";

    return (
    <DeviceContextConsumer>
        {context =>
        <div 
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            width: context === DeviceType.isDesktopOrLaptop ? 'unset': '90%',
            height: '100%'
        }}>
          <>
          <div
            className={classes.paper}
            style={{
              maxHeight: maxHeight,
              width: context === DeviceType.isDesktopOrLaptop ? '75%' : 'unset',
              textAlign: 'left',
              height: window.innerHeight*0.75
            }}>
            <div
            style={{
              textAlign: 'left',
              fontFamily: 'Montserrat',
              fontSize: context === DeviceType.isDesktopOrLaptop ? '24px' : '14px',
              marginTop: '5px'
              }}>{title}</div>
            <div style={{padding: '0px', paddingBottom: '20px'}}>
            <GridList
              cellHeight={context === DeviceType.isDesktopOrLaptop ? window.innerHeight*0.38 : window.innerHeight*0.28}
              className={classes.gridList}
              cols={context === DeviceType.isDesktopOrLaptop ?(images.length > 1 ? (images.length > 4 ? 4.5 : 4) : 1):(images.length > 1 ? 1.5 : 1)}>
              {images.map((tile: string, index: number) => (
                <GridListTile key={index} cols={1}>
                  <img src={tile} alt={title + '_' + index} style={{
                      WebkitTapHighlightColor: 'transparent',
                      height: '100%',
                      objectFit: context.valueOf() === DeviceType.isDesktopOrLaptop ? 'cover' : 'cover',
                      width:context.valueOf() === DeviceType.isDesktopOrLaptop ? '100%' : '100%',
                  }}/>
                </GridListTile>
              ))}
            </GridList>
            </div>
            <div
              className={classes.scroolableContent}
              style={{
                textAlign: 'left',
                height: context === DeviceType.isDesktopOrLaptop ? window.innerHeight*0.28: window.innerHeight*0.28,
              }}>
                <p 
                  style={{
                    textAlign: 'justify',
                    fontFamily: 'Montserrat',
                    overflowY: 'auto',
                    paddingLeft: '5px',
                    paddingRight: '5px',
                    whiteSpace: 'pre-line',
                    fontSize: context === DeviceType.isDesktopOrLaptop ? '14px' : '10px'
                }}>
                  <div dangerouslySetInnerHTML={{ __html: content }} />
                </p>
                </div>
            </div>
          </>
        </div>
      }
    </DeviceContextConsumer>
    );
}

export default AboutMeScreenContent2;