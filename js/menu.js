---
---
// Menu de gauche : généré par Jekyll à partir de _data/plugins.yml (ne pas modifier ici), affiché par js/init.js
var docMenu = [
	{ fr_FR: "Github", en_US: "Github", link: "https://github.com/JEALG/" },
	{ divider: true },
{%- assign parts = "false,true" | split: "," -%}
{%- for part in parts -%}
{%- for p in site.data.plugins.plugins -%}
{%- assign tiers = p.tiers | default: false | append: "" -%}
{%- if tiers == part %}
	{
		fr_FR: {{ p.menu.fr_FR | jsonify }},
		en_US: {{ p.menu.en_US | default: p.menu.fr_FR | jsonify }},
		submenu: [
{%- for key in p.pages -%}
{%- assign pg = site.data.plugins.pages[key] -%}
{%- assign link = "/documentation/plugin-" | append: p.id | append: "/" | append: pg.path %}
			{ link: {{ link | jsonify }}, icon: {{ pg.icon | jsonify }}, fr_FR: {{ pg.fr_FR | jsonify }}, en_US: {{ pg.en_US | default: pg.fr_FR | jsonify }} },
{%- endfor %}
		]
	},
{%- endif -%}
{%- endfor %}
	{ divider: true },
{%- endfor %}
];
