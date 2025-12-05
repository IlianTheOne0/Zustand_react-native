import { Css } from "../../../../utils/Css";

Css.create
(
	{
		shopLayout__footer:
		{
			width: '100%',
			height: 100,

			position: 'absolute',
			bottom: 0,
			left: 0,
			
			paddingLeft: '5%',
			paddingRight: '5%',
			paddingBottom: 40,

			flexDirection: 'row',
			justifyContent: 'space-around',
			alignItems: 'center',

			backgroundColor: '#222'
		},
		shopLayout__footer__button:
		{
			width: `${90 / 3}%`,
			height: '100%',

			justifyContent: 'center',
			alignItems: 'center',
			
			flex: 1
		},
		shopLayout__footer__inactiveTab:
		{
			color: '#888',
			fontSize: 18,
		},
		shopLayout__footer__activeTab:
		{
			color: '#0f0',
			fontSize: 20,
		}
	}
);