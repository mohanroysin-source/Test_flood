from flask import Flask, render_template
import folium

app = Flask(__name__)


def build_map():
    """Create the demo flood map for Bokaro, Jharkhand."""
    folium_map = folium.Map(location=[23.6693, 86.1511], zoom_start=13)
    folium.Marker(
        [23.6693, 86.1511],
        popup="Bokaro, Jharkhand",
        tooltip="FloodGuard Location",
    ).add_to(folium_map)
    return folium_map


@app.route("/map")
def index():
    return render_template("index.html")


@app.route("/")
def live_map():
    return build_map().get_root().render()


if __name__ == "__main__":
    app.run(debug=True)
