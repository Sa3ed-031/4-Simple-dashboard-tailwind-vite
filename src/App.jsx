import HomeIcon from '@mui/icons-material/Home';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import BackupTableIcon from '@mui/icons-material/BackupTable';
import PieChartIcon from '@mui/icons-material/PieChart';
import CreateIcon from '@mui/icons-material/Create';
import StarIcon from '@mui/icons-material/Star';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import './App.css'

function App() {

  return (
    <>
    <div className="bg-[#123] p-[0.5rem] h-full w-[5rem] overflow-hidden hover:w-[20rem]">
      <ul className="relative h-[95%] list-style-[none] menu">
        <li className="profile">
          <div className="w-[55px] h-[55px] overflow-hidden rounded-[50%] flex-shrink-[0]">
            <img src="src\assets\Profile.jpg" alt="" className="w-full" />
          </div>
          <p className="overflow-hidden">Sa3ed al haj hussein</p>
        </li>
        <li className="bg-[#ffffff55]">
          <HomeIcon className="icon"/>
          <p>Dashboard</p>
        </li>
        <li>
          <PeopleAltIcon className="icon"/>
          <p>Clients</p>
        </li>
        <li>
          <BackupTableIcon className="icon"/>
          <p>Products</p>
        </li>
        <li>
          <PieChartIcon className="icon"/>
          <p>Charts</p>
        </li>
        <li>
          <CreateIcon className="icon"/>
          <p>Posts</p>
        </li>
        <li>
          <StarIcon className="icon"/>
          <p>Favorite</p>
        </li>
        <li>
          <SettingsIcon className="icon"/>
          <p>Settings</p>
        </li>
        <li className="log-out">
          <LogoutIcon className="icon"/>
          <p>Log Out</p>
        </li>
      </ul>
    </div>

    <div className="content h-full">
      <div className="title-info">
        <p>Dashboard</p>
      </div>

      <div className="data-info flex items-center justify-between flex-wrap gap-[0.5rem]">
        <div className="box">
                <i className="fas fa-user"></i>
                <div className="data">
                    <p>user</p>
                    <span>100</span>
                </div>
        </div>
        <div className="box">
                <i className="fas fa-pen"></i>
                <div className="data">
                    <p>posts</p>
                    <span>199</span>
                </div>
        </div>
        <div className="box">
                <i className="fas fa-table"></i>
                <div className="data">
                    <p>products</p>
                    <span>340</span>
                </div>
        </div>
        <div className="box">
                <i className="fas fa-dollar"></i>
                <div className="data">
                    <p>revenue</p>
                    <span>$100.000</span>
                </div>
        </div>
      </div>

      <div className="title-info">
        <p>Products</p>
      </div>

      <table className="w-full text-center">
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Count</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>TV</td>
                    <td><span className="price">$149</span></td>
                    <td><span class="count">658</span></td>
                </tr>
                <tr>
                    <td>Tablet</td>
                    <td><span className="price">$98</span></td>
                    <td><span class="count">490</span></td>
                </tr>
                <tr>
                    <td>Mobile</td>
                    <td><span className="price">$80</span></td>
                    <td><span className="count">799</span></td>
                </tr>
                <tr>
                    <td>Iphone</td>
                    <td><span className="price">$99</span></td>
                    <td><span className="count">309</span></td>
                </tr>
                <tr>
                    <td>TV</td>
                    <td><span className="price">$149</span></td>
                    <td><span className="count">658</span></td>
                </tr>
                <tr>
                    <td>Tablet</td>
                    <td><span className="price">$98</span></td>
                    <td><span className="count">490</span></td>
                </tr>
                <tr>
                    <td>Mobile</td>
                    <td><span className="price">$80</span></td>
                    <td><span className="count">799</span></td>
                </tr>
                <tr>
                    <td>Iphone</td>
                    <td><span className="price">$99</span></td>
                    <td><span className="count">309</span></td>
                </tr>
                <tr>
                    <td>TV</td>
                    <td><span className="price">$149</span></td>
                    <td><span className="count">658</span></td>
                </tr>
            </tbody>
        </table>
    </div>
    </>
  )
}

export default App
