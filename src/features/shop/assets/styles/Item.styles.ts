import { Css } from "../../../../utils/Css";

Css.create
(
	{
		shopLayout__item__container:
		{
			width: '100%',
			height: 200,

			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'space-between',

			marginBottom: 20,
			padding: 10,

			backgroundColor: '#424242ff',
			
			borderRadius: 10,

			overflow: 'hidden'
		},
		shopLayout__item__image:
		{
			width: 80,
			height: 80,

			borderRadius: 8,
			marginRight: 15,
			backgroundColor: '#555'
		},
		shopLayout__item__info:
		{
			height: '100%',
			
			flex: 1,
			justifyContent: 'center',
			
			marginRight: 10
		},
		shopLayout__item__info__title:
		{
			marginBottom: 5,

			color: '#ffffffcc',
			
			fontSize: 18,
			fontWeight: 'bold'
		},
		shopLayout__item__info__price:
		{
			marginTop: 10,

			color: '#ffffffcc',
			
			fontSize: 16,
			fontWeight: 'bold'
		},
		shopLayout__item__actions:
		{
			height: '100%',

			flexDirection: 'column',
			alignItems: 'center',
			justifyContent: 'center',
			gap: 10
		},
		shopLayout__item__actions__button:
		{
			width: 175,
			height: 35,

			alignItems: 'center',
			justifyContent: 'center',
			
			backgroundColor: '#607d8bff',

			borderRadius: 5
		},
		shopLayout__item__actions__button__text:
		{
			color: '#ffffffcc',

			fontSize: 14,
			fontWeight: 'bold'
		}
	}
);