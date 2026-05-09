import React from 'react';
import { DeviceContextConsumer, DeviceType } from '../../contexts/DeviceContext';
import { Categories } from "../common/BuyItems";
import { lazy, Suspense } from 'react';
import CenteredDiv from '../common/CenteredDiv';
import CircularProgress from '@material-ui/core/CircularProgress';
import { ContentLayout } from '../layouts/MainLayout';

const GroupScreenContent = lazy(() => import("../common/GroupScreenContent"));

export const Path = "/groups";
export const Title = Categories[1].title;

export type GroupScreenProps = {
  filterByCategory: string;
}

export function GroupScreen(props: GroupScreenProps){
  const { filterByCategory } = props;

  return (
    <DeviceContextConsumer>
    {context =>
        <div style={{
            alignContent: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: context === DeviceType.isDesktopOrLaptop ? 'space-around': 'space-evenly',
            color: 'white',
            paddingBottom: 0,
            height: 'inherit',
            fontSize: context === DeviceType.isDesktopOrLaptop ? '40px' : '25px'
        }}>
            <Suspense fallback={
                <CenteredDiv>
                    <CircularProgress color="secondary" />
                </CenteredDiv>
              }>
                <ContentLayout>
                  <GroupScreenContent filterByCategory={filterByCategory}/>
                </ContentLayout>
            </Suspense>
        </div>
    }
    </DeviceContextConsumer>
  );
}