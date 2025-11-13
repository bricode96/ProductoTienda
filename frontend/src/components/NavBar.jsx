import { Container, Flex, Text, Button, useColorMode } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { HStack } from '@chakra-ui/react'
import { PlusSquareIcon } from "@chakra-ui/icons"


const NavBar = () => {

  const {colorMode, toggleColorMode} = useColorMode(); 

  return (
    <Container maxW="1140px" px={4}>
      <Flex
        h={16}
        alignItems="center"
        justifyContent="space-between"
        flexDir={{
          base: "column",
          sm: "row",
        }}
      >
        <Text
          fontSize={{ base: "22px", sm: "28px" }}
          fontWeight="bold"
          textTransform="uppercase"
          textAlign="center"
          bgGradient="linear(to-l, #7928CA, #FF0080)"
          bgClip="text"
        >

          <Link to={"/"}>Product Store 🛒</Link>
        </Text>

        <HStack spacing={2} alignItems={"center"}>
          <Link to={"/create"}>
          <Button>
              <PlusSquareIcon fontSize={20}/>
          </Button>
          </Link>
          <Button onClick={toggleColorMode}>
            {colorMode === "light" ? "🌙" :"☀️"}

          </Button>
        </HStack>
      </Flex>
    </Container>
  )
}

export default NavBar

