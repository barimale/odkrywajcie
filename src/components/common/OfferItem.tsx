import { Theme, createStyles, makeStyles } from '@material-ui/core/styles';
import GridListTileBar from '@material-ui/core/GridListTileBar';
import { ItemDetails } from './BuyItems';
import { useEffect, useRef } from 'react';
import { ItemDetailsTextButton } from '../molecules/ItemDetailsTextButton';
import { cacheImages, RGBToRGBA } from "../../customTheme";
import useHover from '../../hooks/useHover';
import useTouched from '../../hooks/useTouched';
import { DeviceContextConsumer, DeviceType } from '../../contexts/DeviceContext';
import { useState } from 'react';
import { LoadingInProgress } from '../molecules/LoadingInProgress';
import { getAverageRGB } from '../../utilities/averageBackground';

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    title: {
      color: 'white',
      fontWeight: 'bold',
      whiteSpace: 'break-spaces',
      width: '100%',
      WebkitTapHighlightColor: 'transparent',
    },
    titleBar: {
      background: 'rgba(118, 11, 57, 1)',
      WebkitTapHighlightColor: 'transparent',
    }
  }),
);

export type ClothesItemProps = {
  tile: ItemDetails;
  index: number;
}

function OfferItem(props: ClothesItemProps){
  const classes = useStyles();
  const { tile, index } = props;
  const hoverRef = useRef(null);
  const isHover = useHover(hoverRef);
  const isTouched = useTouched(hoverRef);
  const [ isLoading, setIsLoading] = useState<boolean>(true);
  const [backgroundColor, setBC ] = useState<string>("tansparent");

  useEffect(()=>{
    cacheImages(tile.img).then(async ()=>{
      await getAverageRGB(tile.img[0])
        .then((result: string)=>{
          setBC(RGBToRGBA(result, 1))});
      setIsLoading(false);
    });
  }, [tile.img]);

  return (
    <DeviceContextConsumer>
      {context =>
        <div
          ref={hoverRef}
          onClick={()=>{
            var element = document.getElementById((context.valueOf() === DeviceType.isDesktopOrLaptop ? "ccm" : "ccd")+tile.id);
          
            if(element !==null){
              element.click();
            }
          }}
          style={{
            WebkitTapHighlightColor: 'transparent',
            opacity: context === DeviceType.isDesktopOrLaptop ? (isHover ? '0.67' : '1') : isTouched ? '0.67' : '1',
            cursor: 'pointer',
            height: '100%',
            width: '100%',
            backgroundColor: backgroundColor
        }}>
          {isLoading === true ? (
              <LoadingInProgress />
          ):(
            <img src={tile.img[0]} alt={tile.title} style={{
              WebkitTapHighlightColor: 'transparent',
              maxHeight: context.valueOf() === DeviceType.isDesktopOrLaptop ? 'unset': '100%',
              objectFit: context.valueOf() === DeviceType.isDesktopOrLaptop ? 'cover' : 'cover',
              width:context.valueOf() === DeviceType.isDesktopOrLaptop ? 'auto' : 'auto',
              height:context.valueOf() === DeviceType.isDesktopOrLaptop ? 'inherit' : '100%',
            }}/>
          )}
          <GridListTileBar
            key={index}
            title={<ItemDetailsTextButton item={tile} id={(context.valueOf() === DeviceType.isDesktopOrLaptop ? "ccm" : "ccd")+tile.id}/>}
            classes={{
              root: classes.titleBar,
              title: classes.title
            }}
          />
        </div>
      }
    </DeviceContextConsumer>
  );
}

export default OfferItem;