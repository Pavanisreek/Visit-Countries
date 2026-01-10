import {Component} from 'react'

import {
  AppComponent,
  Heading,
  CountriesList,
  ListItem,
  ListPara,
  ListButton,
  VisitedCountries,
  VisitedListDisplay,
  ListItem1,
  EmptyHeader,
  ItemBox,
  ThumbItem,
  NameBox,
  NameOfItem,
  DeleteButton,
} from './styled'

class Home extends Component {
  // eslint-disable-next-line react/destructuring-assignment
  state = {list: this.props.list}

  onClickChangeVisit = id => {
    this.setState(e => ({
      list: e.list.map(ee => {
        if (ee.id === id) {
          return {...ee, isVisited: !ee.isVisited}
        }
        return ee
      }),
    }))
  }

  onRemoveVisit = id => {
    // console.log('removed', id)
    this.setState(prevState => ({
      list: prevState.list.map(eachItem => {
        if (id === eachItem.id) {
          return {...eachItem, isVisited: !eachItem.isVisited}
        }
        return eachItem
      }),
    }))
  }

  render() {
    const {list} = this.state
    const visitedList = list.filter(each => each.isVisited)

    return (
      <AppComponent>
        <Heading>Countries</Heading>
        <CountriesList>
          {list.map(e => (
            <ListItem key={e.id}>
              <ListPara>{e.name}</ListPara>
              {e.isVisited ? (
                <p
                  style={{
                    font: 'Roboto',
                    color: '#94a3b8',
                    marginRight: '5px',
                    marginBottom: '10px',
                  }}
                >
                  Visited
                </p>
              ) : (
                <ListButton
                  type="button"
                  isVisited={e.isVisited}
                  onClick={() => this.onClickChangeVisit(e.id)}
                >
                  Visit
                </ListButton>
              )}
            </ListItem>
          ))}
        </CountriesList>
        <VisitedCountries>
          <h1
            style={{color: '#ffffff', fontFamily: 'Roboto', fontWeight: 'bold'}}
          >
            Visited Countries
          </h1>
        </VisitedCountries>
        {visitedList.length > 0 ? (
          <VisitedListDisplay>
            {visitedList.map(e =>
              e.isVisited ? (
                <ListItem1 key={e.id}>
                  <ItemBox>
                    <ThumbItem src={e.imageUrl} alt="thumbnail" />
                    <NameBox>
                      <NameOfItem>{e.name}</NameOfItem>
                      <DeleteButton
                        type="button"
                        onClick={() => this.onRemoveVisit(e.id)}
                      >
                        Remove
                      </DeleteButton>
                    </NameBox>
                  </ItemBox>
                </ListItem1>
              ) : (
                ''
              ),
            )}
          </VisitedListDisplay>
        ) : (
          visitedList.length === 0 && (
            <EmptyHeader>No Countries Visited Yet</EmptyHeader>
          )
        )}
      </AppComponent>
    )
  }
}

export default Home
