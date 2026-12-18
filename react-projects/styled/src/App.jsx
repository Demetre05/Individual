import styled from 'styled-components'

function App() {
  return (
    <>
      <Image1 src='illustration-hero.svg'/>
      <H1>Order Summary</H1>
      <P1>You can now listen to millions of songs, audiobooks,
      and podcasts on any device anywhere you like!</P1>
      <Div1>
        <Image2 src='icon-music.svg'/>
        <Div2>
          <B1>Annual Plan</B1>
          <P2>$59.99/year</P2>
        </Div2>
        <A>Change</A>
      </Div1>
      <Btn>Proceed to Payment</Btn>
      <B2>Cancel Order</B2>
    </>
  )
}

export default App

const Image1 = styled.img``

const H1 = styled.h1`
  font-size: 28px;
  color: rgba(31, 46, 85, 1);
  margin: 45px 0 17px 0;
  font-weight: 900;
`

const P1 = styled.p`
  color: rgba(113, 127, 166, 1);
  width: 354px;
  text-align: center;
`

const Div1 = styled.div`
  height: 98px;
  display: flex;
  align-items: center;
  padding: 24px;
  background-color: rgba(247, 249, 255, 1);
  border-radius: 11px;
  margin: 20px 0 32px 0;
`

const Image2 = styled.img`
  width: 48px;
  height: 48px;
`
const Div2 = styled.div`
  margin: 0 94px 0 20px;
`

const B1 = styled.b`
  color: rgba(31, 46, 85, 1);
  font-weight: 900;
`
const P2 = styled.p`
  color: rgba(113, 127, 166, 1);
`

const A = styled.a`
  text-decoration: underline;
  color: rgba(56, 42, 225, 1);
`

const Btn = styled.button`
  width: 354px;
  padding: 15px;
  background-color: rgba(56, 42, 225, 1);
  border: none;
  border-radius: 11px;
  color: white;
  font-weight: 900;
  box-shadow: 0 20px 20px 0 rgba(56, 42, 225, 0.19);
`

const B2 = styled.b`
  color: rgba(113, 127, 166, 1);
  margin: 32px 0 48px 0;
`